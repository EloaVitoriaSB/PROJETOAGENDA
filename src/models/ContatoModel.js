const mongoose = require('mongoose');
const validator = require('validator');

const ContatoSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    sobrenome: { type: String, required: false, default: '' },
    email: { type: String, required: false, default: '' },
    telefone: { type: String, required: false, default: '' },
    criadoEm: { type: Date, default: Date.now }

});

const ContatoModel = mongoose.model('Contato', ContatoSchema);

function Contato(body) {
    this.body = body;
    this.errors = [];
    this.Contato = null;
}


Contato.prototype.register = async function () {
    this.valida();
    if (this.errors.length > 0) return;

    this.contato = await ContatoModel.create(this.body);

};

Contato.prototype.valida = function () {
    this.cleanUp();

    if (!this.body.nome) this.errors.push('Nome é um campo obrigatório');

    if (this.body.email && !validator.isEmail(this.body.email)) this.errors.push('E-mail inválido por favor tente novamente.');

    if (!this.body.email && !this.body.telefone) this.errors.push('É necessario ter pelo menos o campo E-mail ou Telefone preenchidos para registrar um contato');

}

Contato.prototype.cleanUp = function () {
    for (const key in this.body) {
        if (typeof this.body[key] !== 'string') {
            this.body[key] = '';
        }
    }

    this.body = {
        nome: this.body.nome,
        sobrenome: this.body.sobrenome,
        email: this.body.email,
        telefone: this.body.telefone,
    }
}

Contato.prototype.edit = async function (id) {
    if (typeof id !== 'string') return;

    this.valida();
    if (this.errors.length > 0) return;

    this.contato = await ContatoModel.findByIdAndUpdate(id, this.body, { new: true });

}



/// METODOS ESTSTICOS //// //---> nao vao para o prototype logo eles nao tem acesso a palavra 'this'

Contato.buscaPorId = async function (id) {
    if (typeof id !== 'string') return;

    const contato = await ContatoModel.findById(id);
    return contato;

}


Contato.buscaContatos = async function () {
    const contatos = await ContatoModel.find()
        .sort({ criadoEm: -1 });
    return contatos;

}

Contato.delete = async function (id) {
    if (typeof id !== 'string') return;

    const contato = await ContatoModel.findOneAndDelete({ _id: id });
    return contato;

}


module.exports = Contato;
