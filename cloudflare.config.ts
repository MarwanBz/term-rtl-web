export default {
  worker: {
    name: 'term-rtl',
    compatibilityDate: '2026-12-17',
    domains: ['term-rtl.bazstudio.dev'],
    // Without these, every deploy turns the workers.dev address back on.
    workersDev: false,
    previewUrls: false,
  },
}
