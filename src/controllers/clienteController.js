import ClienteRepository from "../repositories/clienteRepository.js";


const clienteRepo = new ClienteRepository();

export default class ClienteController {


    async listar(req, res) {
        const dados = await clienteRepo.listar();
        res.json(dados);
    }


    async buscarCompleto(req, res) {
        const { id } = req.params;

        const cliente = await clienteRepo.buscarPorId(id);
        const enderecos = await enderecoRepo.listarPorCliente(id);
        const telefones = await telefoneRepo.listarPorCliente(id);

        res.json({
            ...cliente,
            enderecos,
            telefones
        });
    }


    async inserir(req, res) {
        const { nome, cpf, cep, dataCad } = req.body;

        const novo = await clienteRepo.inserir({
            nome,
            cpf,
            cep,
            dataCad
        });

        res.json(novo);
    }


    async adicionarEndereco(req, res) {
        const { id } = req.params;
        const { rua, bairro, cidade, estado } = req.body;

        const endereco = await enderecoRepo.inserir({
            cliente_id: id,
            rua,
            bairro,
            cidade,
            estado
        });

        res.json(endereco);
    }

    async atualizar(req, res) {
    const { id } = req.params;
    const { nome, cpf, cep, dataCad } = req.body;

    const result = await clienteRepo.atualizar(id, {
        nome,
        cpf,
        cep,
        dataCad
    });

    if (result.affectedRows === 0) {
        return res.status(404).json({ mensagem: "Cliente não encontrado" });
    }

    res.json({ mensagem: "Cliente atualizado com sucesso" });
}

    async adicionarTelefone(req, res) {
        const { id } = req.params;
        const { telefone } = req.body;

        const tel = await telefoneRepo.inserir({
            cliente_id: id,
            telefone
        });

        res.json(tel);
    }


    async deletar(req, res) {
        const { id } = req.params;
        const result = await clienteRepo.deletar(id);
        res.json(result);
    }
}