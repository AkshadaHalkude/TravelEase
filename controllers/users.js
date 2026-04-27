const User = require("../models/user");

// Render signup page
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

// Handle user signup
module.exports.signup = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        let registeredUser = await User.register(newUser, password);

        // Automatically log in user after signup
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to TravelEase");
            res.redirect("/listings");

        })

    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }

};

// Render login page
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};


// Handles after successful login (Passport handles authentication)
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome Back To TravelEase!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

// Handle logout
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "You are logged out!");
        res.redirect("/listings");
    });
};