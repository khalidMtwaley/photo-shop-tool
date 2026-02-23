# shadow8af QA Checklist

## Documents
- [ ] RGB document
- [ ] CMYK document
- [ ] Different bit depths (8/16 as available)

## Layers
- [ ] Raster layer
- [ ] Text layer
- [ ] Shape layer
- [ ] Smart object
- [ ] Grouped layers
- [ ] Locked layer (should show graceful error)

## Panels / UX
- [ ] Dropshadow: apply, reapply, preset save/load
- [ ] Flat Shadow: large distance performance
- [ ] Perspective: toggles affect engine
- [ ] Card Shadow: toggles combined
- [ ] Selective Blur: selection origin error message
- [ ] Smart Filter Blur: smart object handling

## Performance
- [ ] High step counts (dropshadow) remain responsive
- [ ] Large canvas performance
- [ ] Repeated rapid applies

## Packaging
- [ ] `npm run build` produces `dist/` without TypeScript errors
- [ ] `npm run pack` produces `release/shadow8af.zip`
