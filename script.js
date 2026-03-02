async function buscarEndereco() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    const resultadoDiv = document.getElementById('resultado');

    if (cep.length !== 8) {
        resultadoDiv.innerHTML = '<p class="erro">❌ CEP inválido! Digite 8 números.</p>';
        return;
    }

    resultadoDiv.innerHTML = '<p class="carregando">🔄 Buscando...</p>';

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
            resultadoDiv.innerHTML = '<p class="erro">❌ CEP não encontrado.</p>';
            return;
        }

        resultadoDiv.innerHTML = `
            <p><strong>Logradouro:</strong> ${data.logradouro || 'Não informado'}</p>
            <p><strong>Bairro:</strong> ${data.bairro || 'Não informado'}</p>
            <p><strong>Cidade:</strong> ${data.localidade || 'Não informado'}</p>
            <p><strong>Estado:</strong> ${data.uf || 'Não informado'}</p>
            <p><strong>CEP:</strong> ${data.cep || 'Não informado'}</p>
        `;
    } catch (error) {
        resultadoDiv.innerHTML = '<p class="erro">❌ Erro ao buscar. Tente novamente.</p>';
    }
}