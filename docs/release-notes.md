# Release Notes

v0.1.0 — Initial scaffold and v1 features

- Manifest v5 with 6 panel entrypoints
- Shared UI components (PanelShell, Accordion, FooterActionButton)
- Custom controls (CustomSlider, AngleKnob)
- Preset engine (storage + service) and panel store factory
- Photoshop core wrappers (modal, batchPlay, validation, history)
- Dropshadow, Flat Shadow, Perspective Shadow, Card Shadow, Selective Blur, Smart Filter Blur panels (UI + engine stubs)
- Metadata tracking (local file-backed)
- QA checklist and packaging script (`npm run pack`)

Notes:
- Descriptor builders are placeholders and must be replaced by real `batchPlay` descriptors produced by recording operations in Photoshop.
