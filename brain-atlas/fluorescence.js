(() => {
  // One switch shared across species, layer clones and the export renderer.
  const enabled = {value: false}
  window.atlasFluorescence = {enabled, attach}

  function attach(material, shell, gain, projection) {
    const compile = material.onBeforeCompile
    const key = material.customProgramCacheKey()
    material.customProgramCacheKey = () => key + (shell ? '-fl-shell' : '-fl-region')
    material.onBeforeCompile = function(shader, renderer) {
      compile.call(this, shader, renderer)
      Object.assign(shader.uniforms, {flEnabled: enabled, flGain: gain, flProjection: projection})
      shader.vertexShader = 'varying vec3 flPoint;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>', '#include <begin_vertex>\nflPoint = position;')
      shader.fragmentShader = `
        varying vec3 flPoint;
        uniform bool flEnabled, flProjection;
        uniform float flGain;
        // Object-space grain stays attached to the surface during orbit.
        float flHash(vec3 p) {
          p = fract(p * vec3(.1031,.1030,.0973));
          p += dot(p,p.yxz+33.33);
          return fract((p.x+p.y)*p.z);
        }
      ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
        if (flEnabled) {
          float f = 1.0 - clamp(abs(dot(normal,normalize(vViewPosition))),0.0,1.0);
          float halo = f*f;
          float light = max(dot(normal,normalize(vec3(-.5,.8,.45))),0.0);
          vec3 cell = flPoint * 9.0;
          float grain = flHash(floor(cell));
          float widthPx = clamp(length(fwidth(cell))*.25,.04,.42);
          float dots = smoothstep(.84,.99,grain) *
            (1.0-smoothstep(.19-widthPx,.19+widthPx,length(fract(cell)-.5)));
          ${shell ? `
            float brightness = .32 + .68 * diffuseColor.g;
            vec3 cyan = mix(vec3(.009,.40,.46),vec3(.24,1.,.87),halo);
            outgoingLight = cyan * brightness * (.065 + .19*light + 1.32*halo
              + flGain*(4.6*halo*halo + 8.5*dots) + .052*grain) + .06*outgoingLight;
            diffuseColor.a *= mix(.45+.55*f,1.,smoothstep(.8,1.,opacity));
          ` : `
            float energy = flGain * vGlowBoost;
            float reliefFl = .42 + .55*light + .65*halo;
            if (flProjection) {
              outgoingLight = outgoingLight * (.84+.28*light+.42*halo+.55*dots);
            } else {
              outgoingLight = .14*outgoingLight + diffuseColor.rgb *
                (reliefFl + energy*(1.55+5.4*halo+8.*dots+.27*grain));
              outgoingLight += sqrt(diffuseColor.rgb)*halo*halo*energy*.65;
            }
          `}
        }
        #include <opaque_fragment>
      `)
    }
  }
})()
