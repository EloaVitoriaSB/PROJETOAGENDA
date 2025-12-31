const Login = require('../models/LoginModel');

exports.index = (req, res) => {

    if (req.session.user) return res.render('login-logado');
    return res.render('login');
};

/////////////////////////  PARTE DO REGISTER ////////////////////////////////////////////

exports.register = async (req, res) => {
    try {
        const login = new Login(req.body);

        await login.register();

        if (login.errors.length > 0) {
            req.session.save(function () {
                return res.redirect('/login/index');
            });
            req.flash('errors', login.errors);
            return;
        }

        req.session.save(function () {
            return res.redirect('/login/index');
        });
        req.flash('success', 'Seu usuário foi cadastrado com sucesso!');

    } catch (e) {
        console.log(e);
        return res.render('404');
    }
};

//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//


/////////////////////////// PARTE DO LOGIN ///////////////////////////////////

exports.login = async (req, res) => {
    try {
        const login = new Login(req.body);

        await login.login();

        if (login.errors.length > 0) {
            req.session.save(function () {
                return res.redirect('/login/index');
            });
            req.flash('errors', login.errors);
            return;
        }

        req.session.save(function () {
            return res.redirect('/login/index');
        });
        req.session.user = login.user;
        req.flash('success', 'Você logou no sistema com sucesso!');

    } catch (e) {
        console.log(e);
        return res.render('404');
    }
};


//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//..//

////////////////// AREA DE LOGOUT ///////////////////////////////////////////////////

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login/index')
}