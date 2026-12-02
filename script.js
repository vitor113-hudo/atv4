const form = document.querySelector('#formAluno');

form.addEventListener('submit', (event) => {

    event.preventDefault();

    db.collection('BD3-NoSQL-Firestore').add({
        cod_aluno: document.querySelector('#cod_aluno').value,
        nome: document.querySelector('#nome').value,
        cpf: document.querySelector('#cpf').value,
        rg: document.querySelector('#rg').value,
        telefone_aluno: document.querySelector('#telefone_aluno').value,
        telefone_responsavel: document.querySelector('#telefone_responsavel').value,
        email: document.querySelector('#email').value
    }).then(() => {

        form.reset();
        listarAlunos();

    });

});

function listarAlunos() {

    document.querySelector('#alunos').innerHTML = '';

    db.collection('BD3-NoSQL-Firestore').get().then((dados) => {

        dados.forEach((doc) => {

            document.querySelector('#alunos').innerHTML += `
                <h1>${doc.data().nome}</h1>
                <button onclick="excluirAluno('${doc.id}')">Excluir</button>
            `;

        });

    });

}

function excluirAluno(id) {

    db.collection('BD3-NoSQL-Firestore').doc(id).delete().then(() => {

        listarAlunos();

    });

}

listarAlunos();