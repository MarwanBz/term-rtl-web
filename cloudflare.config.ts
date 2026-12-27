export default {
  worker: {
    name: 'rtlwrap',
    compatibilityDate: '2026-12-17',
    domains: ['rtlwrap.bazstudio.dev'],
    // Without these, every deploy turns the workers.dev address back on.
    workersDev: false,
    previewUrls: false,
  },
}
