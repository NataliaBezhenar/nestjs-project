export default () => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  app: {
    name: process.env.APP_NAME || 'NestJS Project',
  },
});
