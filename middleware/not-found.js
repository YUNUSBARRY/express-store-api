module.exports.notFoundMiddleware = (req, res) => {
  res.status(404).json({msg: 'Route does not exist'})
}