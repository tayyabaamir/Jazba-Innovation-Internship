const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true,
    assetModuleFilename: 'assets/[name][ext]', 
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader', 'postcss-loader'],
      },
      {
        test: /\.(png|jpe?g|gif|webp|svg)$/i,
        type: 'asset/resource', 
      },
    ],
  },
  plugins: [
 
  new HtmlWebpackPlugin({
    template: './src/index.html',
    filename: 'index.html', 
  }),
  new HtmlWebpackPlugin({
    template: './src/sports.html',
    filename: 'sports.html', 
  }),

   new HtmlWebpackPlugin({
    template: './src/health.html',
    filename: 'health.html',
  }),
    new HtmlWebpackPlugin({
    template: './src/entertainment.html',
    filename: 'entertainment.html',
  }),

    new HtmlWebpackPlugin({
    template: './src/business.html',
    filename: 'business.html',
  }),
],


  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    port: 3001,
    open: true,
    hot: true, 
    watchFiles: ['src/**/*'], 
  },
  mode: 'development',
};
