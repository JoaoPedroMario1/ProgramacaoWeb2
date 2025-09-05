import { ALUNO, CIDADE, PROFESSOR, USUARIO } from "./constants.sistema";

export const SERVIDOR = "http://localhost:8000";
export const CLIENTE = "http://localhost:3000";

const ROTA_SISTEMA = 'rest/sistema';
const ROTA_AUTH = 'rest/auth';

const LISTAR = 'listar';
const CRIAR = 'criar';
const POR_ID = 'buscar';
const ATUALIZAR = 'alterar';
const EXCLUIR = 'excluir';

function gerarRotaSistema(entity : string){
    const base = `/${ROTA_SISTEMA}/${entity}`;
    return {
        BASE: base,
        LIST: `/${LISTAR}`,
        CREATE: `/${CRIAR}`,
        POR_ID: `/${POR_ID}/:id`,
        ATUALIZAR: `/${ATUALIZAR}/:id`,
        EXCLUIR: `/${EXCLUIR}/:id`,
    }
};

//CRIAR ROTAS DE FORMA DINAMICA PARA OS ENDPOINTS
//RECURSO, URLs, URI...
export const ROTA = {
    USUARIO: gerarRotaSistema(USUARIO),
    PROFESSOR: gerarRotaSistema(PROFESSOR),
    CIDADE: gerarRotaSistema(CIDADE),
    ALUNO: gerarRotaSistema(ALUNO),
};