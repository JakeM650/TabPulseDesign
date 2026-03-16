module.exports = (ctx) => ({
  plugins: {
    'postcss-import': {},
    'cssnano': ctx.env === 'production' ? { preset: 'default' } : false,
  }
});
