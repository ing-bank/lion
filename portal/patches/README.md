# Portal-only patches

Patches for packages that only the portal installs (the astro toolchain). They live here, not in the
repository's `patches/`, because the root `postinstall` runs `patch-package` over `patches/` and
the root install has no astro. A patch there for a package the root install lacks makes
`patch-package` fail, and on CI (where `--error-on-fail` is on) that fails the root install.
The portal's `postinstall` applies `../patches` first, then this directory.

## astro

### Why

`astro build` builds the image service in its own Vite environment, then imports the built entry to
generate the optimized images. `loadBuildImageService` (`dist/core/build/image-service.js`) takes
the **first** entry chunk of that build. Astro's `before-hydration` scripts plugin
(`@astrojs/vite-plugin-astro`) emits `astro:scripts/before-hydration.js` as an extra entry chunk in
every `client` and `server` environment, and that includes the image-service one. `@lion/astro-lit`
injects a `before-hydration` script (the lit hydration support), so the image-service build has
two entry chunks. The loader picks the hydration script, which has no default export, and the
build fails with:

> InvalidImageService: The image service `astro/assets/services/sharp` generates prerendered
> images during the build, but it is not a local service: it doesn't implement `transform()`.

Upstream is unchanged as of astro 7.4.14 / `@astrojs/vite-plugin-astro` 0.1.4.

### What the patch changes

The loader selects the entry chunk whose `facadeModuleId` is the image-service virtual entry
(`\0virtual:astro:image-service-entry`) instead of whichever entry comes first.

### Updating

The patch file name carries the astro version. When astro is bumped, check whether upstream has
fixed `loadBuildImageService`. If it hasn't, reapply the change to the new
`node_modules/astro/dist/core/build/image-service.js` and run
`npx patch-package astro --patch-dir patches` from `portal/`.
