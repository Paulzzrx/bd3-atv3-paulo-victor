// Seleciona o banco de dados
use("BD3-NoSQL-AtlasMongoDB");

// Ação listada A
db['bd3-nosql-atv1'].insertMany(
    [
        {
            "cod_aluno": 1,
            "cod_turma": 101,
            "nome": "Lucas",
            "cpf": "12345678913",
            "rg": "123456781",
            "telefone_aluno": "11988887771",
            "telefone_responsavel": "11977776661",
            "email": "lucas@email.com",
            "data_nascimento": "2005-06-12T00:00:00Z"
        },
        {
            "cod_aluno": 2,
            "cod_turma": 101,
            "nome": "Mariana Alves",
            "cpf": "23456789017",
            "rg": "234567892",
            "telefone_aluno": "11911112221",
            "telefone_responsavel": "11922223331",
            "email": "mariana.alves@email.com",
            "data_nascimento": "2006-03-08T00:00:00Z"
        },
        {
            "cod_aluno": 3,
            "cod_turma": 102,
            "nome": "Rafael",
            "cpf": "34567890129",
            "rg": "345678903",
            "telefone_aluno": "11933334441",
            "telefone_responsavel": "11944445551",
            "email": "rafael@email.com",
            "data_nascimento": "2005-10-18T00:00:00Z"
        },
        {
            "cod_aluno": 4,
            "cod_turma": 102,
            "nome": "Beatriz Costa",
            "cpf": "45678901231",
            "rg": "456789013",
            "telefone_aluno": "11955556661",
            "telefone_responsavel": "11966667771",
            "email": "beatriz.costa@email.com",
            "data_nascimento": "2006-09-04T00:00:00Z"
        },
        {
            "cod_aluno": 5,
            "cod_turma": 103,
            "nome": "João Pedro",
            "cpf": "56789012341",
            "rg": "567890121",
            "telefone_aluno": "11977778881",
            "telefone_responsavel": "11988889991",
            "email": "joaopedro@email.com",
            "data_nascimento": "2005-02-14T00:00:00Z"
        },
        {
            "cod_aluno": 6,
            "cod_turma": 103,
            "nome": "Camila",
            "cpf": "67890123451",
            "rg": "678901231",
            "telefone_aluno": "11999990002",
            "telefone_responsavel": "11900001112",
            "email": "camila@email.com",
            "data_nascimento": "2006-11-20T00:00:00Z"
        },
        {
            "cod_aluno": 7,
            "cod_turma": 101,
            "nome": "Thiago Martins",
            "cpf": "78901234561",
            "rg": "789012347",
            "telefone_aluno": "11912345671",
            "telefone_responsavel": "11987654322",
            "email": "thiago.m@email.com",
            "data_nascimento": "2005-05-25T00:00:00Z"
        },
        {
            "cod_aluno": 8,
            "cod_turma": 104,
            "nome": "Isabela",
            "cpf": "89012345671",
            "rg": "890123451",
            "telefone_aluno": "11923456781",
            "telefone_responsavel": "11998765431",
            "email": "isabela@email.com",
            "data_nascimento": "2006-06-22T00:00:00Z"
        },
        {
            "cod_aluno": 9,
            "cod_turma": 104,
            "nome": "Gustavo Rocha",
            "cpf": "90123456781",
            "rg": "901234561",
            "telefone_aluno": "11934567892",
            "telefone_responsavel": "11909876541",
            "email": "gustavo.rocha@email.com",
            "data_nascimento": "2005-08-18T00:00:00Z"
        },
        {
            "cod_aluno": 10,
            "cod_turma": 102,
            "nome": "Ana Clara",
            "cpf": "01234567892",
            "rg": "012345671",
            "telefone_aluno": "11945678903",
            "telefone_responsavel": "11919876541",
            "email": "anaclara@email.com",
            "data_nascimento": "2006-10-07T00:00:00Z"
        }
    ]

);     

// Ação listada B
db["bd3-nosql-atv1"].find();

// Ação listada C
db["bd3-nosql-atv1"].find(
  {cpf: '56789012341'},
  {cod_aluno: 0}
);

// Ação listada D
db["bd3-nosql-atv1"].updateOne(
  {cpf: '34567890129'},
  {$set: {nome: 'Paulo'}}
);

// Ação listada E
db["bd3-nosql-atv1"].updateOne(
  {rg: '456789013'},
  {$set: {telefone_aluno: '11976548723'}}
);

// Ação listada F
db["bd3-nosql-atv1"].deleteOne(
  {rg: '012345671'}
);

// Ação listada G
db["bd3-nosql-atv1"].deleteOne(
  {cpf: '89012345671'}
);