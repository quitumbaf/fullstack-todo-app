class WelcomeController {
  static welcome(req, res) {
    res.status(200).json({
      message: "Welcome to the To-Do List API!",
    });
  }
}

module.exports = WelcomeController;