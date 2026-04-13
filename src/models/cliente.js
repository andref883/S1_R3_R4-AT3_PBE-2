export default class Cliente {
    constructor(id, nome, cpf, cep, dataCad, enderecos = [], telefones = []) {
        this.id = id;
        this.nome = nome;
        this.cpf = cpf;
        this.cep = cep;
        this.dataCad = dataCad;
        this.enderecos = enderecos;
        this.telefones = telefones;
    }
}