let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];

function cadastrarOficina() {
  
    var nome = document.getElementById("nome").value;
    var local = document.getElementById("local").value;
    var categoria = document.getElementById("categoria").value;
    var vagas = document.getElementById("vagas").value;
    var data = document.getElementById("data").value;
    var descricao = document.getElementById("descricao").value;
    var cargaHoraria = document.getElementById("cargaHoraria").value;

    if (!nome || !local || !categoria || !data) {
        alert("É OBRIGATORIO PRENCHER TUDO ")
        return;
    }
  }

  var novaOficina = {
    nome : nome,
    local : local,
    categoria : categoria,
    vagas : vagas,
    data : data,
    descricao : descricao,
    cargaHoraria : cargaHoraria

  }

  oficinas.push(novaOficina)

  mostrarOficinas();

  function mostrarOficinas() {
    const oficinasHtml = document.getElementById("lista-oficinas");

    oficinasHtml.innerHTML = "";
    for (var oficina of oficinas.reverse()) {
        const dataFormatada = oficina.data.split("-").reverse().join("/");

        oficinasHtml.innerHTML += `
            <li>
                <span class="categoria">${oficina.categoria}</span>
                <h3>${oficina.nome}</h3>
                <p class="detalhes">${oficina.local} - ${dataFormatada}</p>
                <p>${oficina.descricao}</p>
                <h3>${oficina.vagas}</h3>
                <p>${oficina.data}</p>
                <p>${oficina.local}<p/>
                <h3>${oficina.cargaHoraria}
                <button type="button" onclick="deletar('${oficina.nome}')">Deletar</button>
                <button type="button" onclick="atualizar('${oficina.nome}')">Atualizar</button>
            </li>
        `;
    }
}

function deletar(nome) {
    var querDeletar = confirm("tem cercteza que quer apagar essa oficina ????????? " + nome);
    if (querDeletar === false) {
        return;
    }

    oficinas = oficinas.filter((item) => item.nome !== nome);
    mostrarOficinas();
}

function editar(nome) {
    var i = objetos.findIndex(item => item.nome === nome);

    document.getElementById("nome").value = oficinas[i].nome
    document.getElementById("local").value = oficinas[i].local
    document.getElementById("descricao").value = oficinas[i].descricao
    document.getElementById("categoria").value = oficinas[i].categoria
    document.getElementById("data").value = oficinas[i].data;
    document.getElementById("vagas").value = oficinas[i].vagas
    document.getElementById("turno").value = turno[i].turno
    document.getElementById("cargaHoraria").value = cargaHoraria[i].cargaHoraria
    document.getElementById("btn-cadastrar").innerText = "Salvar";

}
