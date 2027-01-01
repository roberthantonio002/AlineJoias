'use strict';

// Carrega as fontes do Google sem bloquear a renderização inicial (compatível com a CSP)
(function loadFontsAsync() {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Montserrat:wght@400;500;600&display=swap';
  document.head.appendChild(link);
})();

// Os brilhos e movimentos ficam sempre ligados. Quem preferir pode desligar em "Reduzir animações"
// (rodapé); a escolha fica salva neste navegador.
(function () {
  const CHAVE = 'alinejoias_efeitos';
  const raiz = document.documentElement;
  const botao = document.getElementById('alternarEfeitos');

  function desligadoNoNavegador() {
    try { return localStorage.getItem(CHAVE) === 'off'; } catch (e) { return false; }
  }

  function aplicar(desligar) {
    raiz.classList.toggle('sem-efeitos', desligar);
    if (botao) botao.textContent = desligar ? 'Ativar animações' : 'Reduzir animações';
  }

  aplicar(desligadoNoNavegador());

  if (botao) {
    botao.addEventListener('click', () => {
      const desligar = !raiz.classList.contains('sem-efeitos');
      try { localStorage.setItem(CHAVE, desligar ? 'off' : 'on'); } catch (e) { /* ignora */ }
      aplicar(desligar);
    });
  }
})();

/* ==========================================================
   ALINE JOIAS · Catálogo
   ========================================================== */

/* ---------- CONFIGURAÇÕES ---------- */
const NOME_LOJA = 'Aline Joias'; // usado na mensagem do botão geral do WhatsApp
const WHATSAPP_NUMBER = '5549991023413'; // 55 + DDD + número, sem espaços
const LIMITE_INICIAL = 4; // Quantidade de peças exibidas antes de clicar em "Ver mais"
const PASSO_VER_MAIS = 12; // Quantas peças aparecem a cada clique em "Ver mais"
const TEXTO_SEM_PRECO = 'Consulte o valor'; // Aparece quando a peça não tem preço
const CHAVE_FAVORITOS = 'alinejoias_favoritos'; // lista de favoritos (fica só no navegador da cliente)

/* ---------- INFORMAÇÕES DA LOJA (preencha o que a loja oferece) ----------
   Só aparece no site o que estiver preenchido. Campo vazio ('') fica escondido.
   Exemplos: cidade: 'Atendemos [sua cidade] e região'
             entrega: 'Entregas combinadas pelo WhatsApp'
             pagamento: 'Pix e cartão de crédito'
             trocas: 'Trocas em até 7 dias após o recebimento'
             garantia: 'Garantia de 6 meses no banho'  */
const INFO_LOJA = {
  cidade: 'Preferencialmente atendemos Curitibanos',
  entrega: 'Para Curitibanos, entregamos pessoalmente.',
  pagamento: 'A combinar pelo WhatsApp',
  trocas: '',
  garantia: ''
};

/* ---------- CATÁLOGO ----------
   Para esconder uma peça sem apagá-la: ativo: false
   VALOR: escreva em price exatamente como quer que apareça, ex.: price: 'R$ 89,90'
   Sem o campo price (ou price: ''), o site mostra "Consulte o valor".

   Modelo para uma peça nova (copie, cole antes do ] final e mude os dados;
   não esqueça a vírgula depois da peça anterior; o id não pode se repetir):
   {
     id: '106',
     ativo: true,
     name: 'Nome da peça',
     category: 'Brincos',
     price: 'R$ 00,00',
     tagline: 'Frase curta de destaque.',
     desc: 'Descrição da peça.',
     image: 'image/arquivo.jpg'
   }
*/
const products = [
  {
    id: '1',
    ativo: true,
    name: 'Brinco trevo zircônia',
    category: 'Brincos',
    price: 'R$ 64,98',
    tagline: 'A intensidade e o brilho combinados com a delicadeza do afeto.',
    desc: 'Impecável nos detalhes! O formato de trevo cravejado tem um brilho maravilhoso e um acabamento superfino. É daqueles brincos coringas que combinam com tudo.',
    image: 'image/brincotrevo.jpg'
  },
  {
    id: '2',
    ativo: true,
    name: 'Brinco Snake',
    category: 'Brincos',
    price: 'R$ 84,90',
    tagline: 'Contemporâneo e luxuoso.',
    desc: 'Para quem ama peças com personalidade, o Brinco Snake é a escolha ideal. A mistura do dourado polido com a cravação cria um efeito incrível e superatual.',
    image: 'image/brincosnake.jpg'
  },
  {
    id: '3',
    ativo: true,
    name: 'Brinco trio estrela delicado',
    category: 'Brincos',
    price: 'R$ 89,90',
    tagline: 'Ilumine o seu visual com a versatilidade deste trio encantador.',
    desc: 'Com três pares em tamanhos diferentes, este conjunto permite criar combinações modernas para o primeiro, segundo e terceiro furos. Uma semijoia leve e sofisticada.',
    image: 'image/brincotrio.jpg'
  },
  {
    id: '4',
    ativo: false,
    name: 'Brinco argola grande cravejado em zircônia',
    category: 'Brincos',
    price: 'R$ 89,90',
    tagline: 'O clássico reinventado com brilho intenso e presença marcante.',
    desc: 'Argola ampla com cravação impecável de zircônias que refletem a luz a cada movimento. Uma peça imponente e leve para elevar produções do dia a dia ou eventos.',
    image: 'image/brincoargola.jpg'
  },
  {
    id: '5',
    ativo: true,
    name: 'Brinco minimalista no ródio branco',
    category: 'Brincos',
    price: 'R$ 64,90',
    tagline: 'Sofisticação discreta e acabamento espelhado no ródio branco.',
    desc: 'Design clean e atemporal, pensado para mulheres que apreciam a elegância dos detalhes sutis. Perfeito para usar sozinho ou compor um mix moderno no segundo furo.',
    image: 'image/brincominimalista.jpg'
  },
  {
    id: '6',
    ativo: true,
    name: 'Brinco pedra verde cristalino',
    category: 'Brincos',
    price: 'R$ 69,98',
    tagline: 'O frescor e a nobreza do verde em uma lapidação encantadora.',
    desc: 'Destaque para a pedra verde translúcida que traz um ponto de cor sofisticado ao rosto. Uma peça vibrante e refinada para iluminar qualquer produção.',
    image: 'image/brincopedra.jpg'
  },
  {
    id: '7',
    ativo: true,
    name: 'Brinco gota elegance',
    category: 'Brincos',
    price: 'R$ 74,98',
    tagline: 'Linhas fluidas que alongam e valorizam a feminilidade.',
    desc: 'Com formato clássico de gota e acabamento polido de alto brilho, este brinco une suavidade e requinte em uma peça versátil para todas as ocasiões.',
    image: 'image/brincogota.jpg'
  },
  {
    id: '8',
    ativo: true,
    name: 'Brinco ear cuff folhas de luxo',
    category: 'Brincos',
    price: 'R$ 69,98',
    tagline: 'Design orgânico que abraça a orelha com modernidade.',
    desc: 'Inspirado na delicadeza das folhas, este ear cuff desenha o contorno da orelha com brilho e sofisticação, trazendo um toque contemporâneo sem precisar de vários furos.',
    image: 'image/brincoear.jpg'
  },
  {
    id: '9',
    ativo: false,
    name: 'Colar coração ônix e Brinco gota ônix',
    category: 'Conjuntos',
    price: 'R$ 149,90',
    tagline: 'O contraste marcante e elegante da pedra ônix.',
    desc: 'Combinação sofisticada que une o colar com pingente de coração e o brinco em formato de gota na tonalidade ônix. Peças intensas e atemporais para looks cheios de estilo.',
    image: 'image/colarebrinco.jpg'
  },
  {
    id: '10',
    ativo: true,
    name: 'Brinco gala cristal',
    category: 'Brincos',
    price: 'R$ 89,90',
    tagline: 'Brilho deslumbrante pensado para momentos inesquecíveis.',
    desc: 'Com lapidação cristalina de alto impacto, o Brinco Gala é a escolha certa para festas, jantares e ocasiões especiais onde você deseja ser o centro das atenções.',
    image: 'image/brincogala.jpg'
  },
  {
    id: '11',
    ativo: false,
    name: 'Conjunto gota zircônia',
    category: 'Conjuntos',
    price: 'R$ 149,99',
    tagline: 'Harmonia perfeita entre colar e brincos com brilho da zircônia.',
    desc: 'Conjunto completo composto por colar e par de brincos com lapidação em gota zircônia. Uma opção refinada e pronta para presentear ou transformar o seu visual com unidade e elegância.',
    image: 'image/conjuntogota.jpg'
  },
  {
    id: '12',
    ativo: true,
    name: 'Brinco ônix',
    category: 'Brincos',
    price: 'R$ 68,98',
    tagline: 'Sobriedade, força e elegância em cada detalhe.',
    desc: 'O tom profundo do ônix traz um ar de mistério e sofisticação clássica. Um brinco versátil que transita com facilidade do ambiente de trabalho a eventos noturnos.',
    image: 'image/brincoonix.jpg'
  },
  {
    id: '13',
    ativo: true,
    name: 'Brinco botão luxuoso',
    category: 'Brincos',
    price: 'R$ 74,98',
    tagline: 'Estilo vintage com acabamento impecável e confortável.',
    desc: 'Modelo botão que se ajusta perfeitamente ao lóbulo, oferecendo conforto absoluto e um visual rico em detalhes. Ideal para quem busca presença sem abrir mão da praticidade.',
    image: 'image/brincobotao.jpg'
  },
  {
    id: '14',
    ativo: true,
    name: 'Colar aqua serene',
    category: 'Colares',
    price: 'R$ 99,90',
    tagline: 'A serenidade dos tons cristalinos iluminando o seu colo.',
    desc: 'Colar delicado com pedra em tonalidade suave e refrescante, perfeito para trazer leveza e um ponto de luz sutil ao decote.',
    image: 'image/colaraqua.jpg'
  },
  {
    id: '15',
    ativo: true,
    name: 'Colar corrente malha trevo cristal',
    category: 'Colares',
    price: 'R$ 139,90',
    tagline: 'Caimento fluido com o charme icônico do trevo cristal.',
    desc: 'Corrente em malha maleável de brilho intenso acompanhada do pingente de trevo cristal. Uma peça sofisticada que pode ser usada sozinha ou em camadas.',
    image: 'image/colarcorrente.jpg'
  },
  {
    id: '16',
    ativo: true,
    name: 'Anel prata lavanda',
    category: 'Anéis',
    price: 'R$ 119,90',
    tagline: 'Romantismo e delicadeza em um tom lavanda encantador.',
    desc: 'Anel com acabamento prateado e pedra em tonalidade lavanda suave, ideal para adicionar um toque feminino, moderno e cheio de personalidade às mãos.',
    image: 'image/anelprata.jpg'
  },
  {
    id: '17',
    ativo: true,
    name: 'Brinco morganita flor rosa',
    category: 'Brincos',
    price: 'R$ 89,90',
    tagline: 'A suavidade da morganita rosa em um design floral apaixonante.',
    desc: 'Pétalas delicadas em tom rosa morganita que iluminam o rosto com romantismo e doçura. Uma semijoia encantadora para celebrar a feminilidade.',
    image: 'image/brincomorganita.jpg'
  },
  {
    id: '18',
    ativo: false,
    name: 'Conjunto pérola',
    category: 'Conjuntos',
    price: 'R$ 149,90',
    tagline: 'A elegância atemporal das pérolas em perfeita harmonia.',
    desc: 'Um clássico indispensável que exala sofisticação. Este conjunto une colar e brincos de pérolas com acabamento impecável, perfeito para ocasiões formais ou para dar um toque de classe ao visual diário.',
    image: 'image/conjuntoperola.jpg'
  },
  {
    id: '19',
    ativo: true,
    name: 'Conjunto coração cristal',
    category: 'Conjuntos',
    price: 'R$ 149,90',
    tagline: 'Romance e brilho em um design apaixonante.',
    desc: 'Composto por colar e brincos com pedras em formato de coração e lapidação cristalina, este conjunto é a escolha perfeita para expressar afeto e iluminar o seu visual com muita delicadeza.',
    image: 'image/conjuntocoracao.jpg'
  },
  {
    id: '20',
    ativo: true,
    name: 'Conjunto trevo ônix',
    category: 'Conjuntos',
    price: 'R$ 139,98',
    tagline: 'Sorte, estilo e o contraste marcante do ônix.',
    desc: 'Moderno e cheio de significado, este conjunto traz o formato icônico de trevo com detalhes na tonalidade ônix. Uma combinação sofisticada que eleva qualquer produção.',
    image: 'image/conjuntotrevoonix.jpg'
  },
  {
    id: '21',
    ativo: true,
    name: 'Anel cravejado da zircônia rosa',
    category: 'Anéis',
    price: 'R$ 119,90',
    tagline: 'Delicadeza e cor em uma cravação impecável.',
    desc: 'Este anel une o brilho das zircônias com a suavidade do tom rosa, criando um ponto de destaque encantador e feminino para as suas mãos.',
    image: 'image/anelcravejado.jpg'
  },
  {
    id: '22',
    ativo: true,
    name: 'Anel solitário',
    category: 'Anéis',
    price: 'R$ 89,98',
    tagline: 'A sofisticação minimalista do clássico solitário.',
    desc: 'Uma peça indispensável no porta-joias. O anel solitário traz uma gema central de destaque com design limpo e atemporal, perfeito para usar sozinho ou em mix de anéis.',
    image: 'image/anelsolitario.jpg'
  },
  {
    id: '23',
    ativo: true,
    name: 'Anel regulável',
    category: 'Anéis',
    price: 'R$ 109,98',
    tagline: 'Praticidade e versatilidade sem abrir mão do estilo.',
    desc: 'Com um design adaptável que se ajusta perfeitamente ao dedo, este anel regulável oferece conforto absoluto e um visual moderno para o dia a dia.',
    image: 'image/anelregulavel.jpg'
  },
  {
    id: '24',
    ativo: true,
    name: 'Anel solitário cravejado na zircônia',
    category: 'Anéis',
    price: 'R$ 119,98',
    tagline: 'Brilho intensificado com acabamento sofisticado.',
    desc: 'Uma releitura luxuosa do clássico solitário, apresentando o aro inteiramente cravejado em zircônias que refletem luz de todos os ângulos.',
    image: 'image/anelsolitariocravejado.jpg'
  },
  {
    id: '25',
    ativo: true,
    name: 'Anel coração',
    category: 'Anéis',
    price: 'R$ 119,98',
    tagline: 'O romantismo em evidência com muito brilho.',
    desc: 'Delicado e expressivo, este anel em formato de coração é ideal para quem ama carregar símbolos afetivos com elegância e sofisticação nas mãos.',
    image: 'image/anelcoracao.jpg'
  },
  {
    id: '26',
    ativo: true,
    name: 'Anel medalha',
    category: 'Anéis',
    price: 'R$ 89,90',
    tagline: 'Inspiração clássica com um toque contemporâneo.',
    desc: 'O anel medalha traz presença e estilo marcante. Uma peça versátil que transita perfeitamente entre produções casuais e composições elaboradas.',
    image: 'image/anelmedalha.jpg'
  },
  {
    id: '27',
    ativo: true,
    name: 'Anel minimalista',
    category: 'Anéis',
    price: 'R$ 89,90',
    tagline: 'A beleza na simplicidade dos detalhes.',
    desc: 'Clean, leve e sofisticado. Este anel minimalista é perfeito para quem aprecia um estilo discreto ou adora criar mix de anéis modernos e elegantes.',
    image: 'image/anelminimalista.jpg'
  },
  {
    id: '28',
    ativo: true,
    name: 'Anel ponto de luz prata 925',
    category: 'Anéis',
    price: 'R$ 139,99',
    tagline: 'O brilho sutil que ilumina as suas mãos.',
    desc: 'Confeccionado em prata 925 de alta qualidade, este anel apresenta uma gema central solitária que funciona como um verdadeiro ponto de luz delicado e eterno.',
    image: 'image/anelponto.jpg'
  },
  {
    id: '29',
    ativo: true,
    name: 'Anel cristal prata 925',
    category: 'Anéis',
    price: 'R$ 139,90',
    tagline: 'Pureza e brilho cristalino em prata 925.',
    desc: 'Unindo a durabilidade da prata 925 com o encanto de uma pedra de cristal lapidada, este anel oferece sofisticação e destaque refinado para qualquer look.',
    image: 'image/anelcristal.jpg'
  },
  {
    id: '30',
    ativo: true,
    name: 'Anel entre laços prata 925',
    category: 'Anéis',
    price: 'R$ 119,90',
    tagline: 'Design fluido e delicado inspirado em laços.',
    desc: 'Uma joia cheia de significado e charme. Confeccionado em prata 925, seu design em formato de laços entrelaçados traz um toque romântico e sofisticado às mãos.',
    image: 'image/anelentre.jpg'
  },
  {
    id: '31',
    ativo: true,
    name: 'Colar casal de filho',
    category: 'Colares',
    price: 'R$ 104,90',
    tagline: 'O amor de mãe eternizado em cada detalhe.',
    desc: 'Uma joia afetiva e delicada que simboliza o vínculo especial com os filhos. Com acabamento refinado, é a escolha perfeita para carregar quem você mais ama sempre perto do coração.',
    image: 'image/colarcasal.jpg'
  },
  {
    id: '32',
    ativo: true,
    name: 'Colar filho menino coração',
    category: 'Colares',
    price: 'R$ 69,90',
    tagline: 'Delicadeza e afeto em um símbolo inesquecível.',
    desc: 'Pingente encantador que une a figura do menino ao formato de coração, trazendo brilho suave e muito significado para o seu dia a dia ou para presentear uma mãe especial.',
    image: 'image/colarfilho.jpg'
  },
  {
    id: '33',
    ativo: true,
    name: 'Colar laço',
    category: 'Colares',
    price: 'R$ 129,90',
    tagline: 'Feminilidade e romantismo em um design encantador.',
    desc: 'Com linhas suaves e acabamento impecável, o colar laço traz um toque doce e sofisticado ao decote, sendo uma peça versátil para produções delicadas.',
    image: 'image/colarlaco.jpg'
  },
  {
    id: '34',
    ativo: true,
    name: 'Colar cavalo',
    category: 'Colares',
    price: 'R$ 84,90',
    tagline: 'Força, liberdade e elegância em uma peça cheia de personalidade.',
    desc: 'Pensado para quem ama o universo equestre ou busca um símbolo de liberdade e determinação, este colar combina traços delicados com brilho sutil.',
    image: 'image/colarcavalo.jpg'
  },
  {
    id: '35',
    ativo: true,
    name: 'Colar trevo malha',
    category: 'Colares',
    price: 'R$ 129,90',
    tagline: 'Caimento moderno com o charme icônico do trevo.',
    desc: 'A corrente em malha garante um visual contemporâneo e fluido, destacando o pingente de trevo com elegância. Perfeito para usar sozinho ou em composições.',
    image: 'image/colartrevo.jpg'
  },
  {
    id: '36',
    ativo: true,
    name: 'Colar aurora rose',
    category: 'Colares',
    price: 'R$ 114,90',
    tagline: 'A suavidade e o brilho romântico da tonalidade rosé.',
    desc: 'Inspirado nas cores do amanhecer, o Colar Aurora Rose ilumina o colo com delicadeza e sofisticação, harmonizando perfeitamente com diferentes tons de pele.',
    image: 'image/colaraurora.jpg'
  },
  {
    id: '37',
    ativo: true,
    name: 'Colar trevo ônix',
    category: 'Colares',
    price: 'R$ 89,90',
    tagline: 'Sorte e sobriedade no contraste elegante do ônix.',
    desc: 'Clássico e atemporal, este colar combina o formato de trevo com a profundidade da pedra ônix, criando uma peça marcante que valoriza qualquer produção.',
    image: 'image/colartrevoonix.jpg'
  },
  {
    id: '38',
    ativo: true,
    name: 'Colar trevo cristal',
    category: 'Colares',
    price: 'R$ 139,90',
    tagline: 'Brilho puro e refinamento em um design clássico.',
    desc: 'O pingente de trevo com acabamento cristalino reflete a luz com intensidade sutil, trazendo leveza e sofisticação para ocasiões diurnas ou noturnas.',
    image: 'image/colartrevocristal.jpg'
  },
  {
    id: '39',
    ativo: true,
    name: 'Colar rosa negra zircônia',
    category: 'Colares',
    price: 'R$ 149,90',
    tagline: 'Intensidade, mistério e luxo em cada pétala.',
    desc: 'Uma peça de presença marcante que une a beleza singular da rosa negra ao brilho sofisticado das zircônias. Ideal para mulheres que apreciam semijoias exclusivas.',
    image: 'image/colarrosa.jpg'
  },
  {
    id: '40',
    ativo: true,
    name: 'Colar filho menino ródio branco',
    category: 'Colares',
    price: 'R$ 89,90',
    tagline: 'Brilho espelhado no ródio branco celebrando o amor materno.',
    desc: 'Com acabamento nobre em ródio branco, este colar apresenta o pingente de menino com detalhes delicados e durabilidade superior para acompanhar todos os momentos.',
    image: 'image/colarfilhomenino.jpg'
  },
  {
    id: '41',
    ativo: true,
    name: 'Colar profissão letras ródio branco',
    category: 'Colares',
    price: 'R$ 84,98',
    tagline: 'Carregue com orgulho a paixão pela sua vocação.',
    desc: 'Com tipografia delicada e banho em ródio branco de alto brilho, este colar é a forma perfeita de expressar amor pela sua profissão ou presentear em formaturas.',
    image: 'image/colarprofissao.jpg'
  },
  {
    id: '42',
    ativo: true,
    name: 'Colar pedagogia violeta no ródio branco',
    category: 'Colares',
    price: 'R$ 84,99',
    tagline: 'Homenagem elegante à arte de educar e transformar.',
    desc: 'Confeccionado no ródio branco com detalhe na tonalidade violeta, símbolo da Pedagogia, este colar une significado profundo e acabamento refinado.',
    image: 'image/colarpedagogia.jpg'
  },
  {
    id: '43',
    ativo: true,
    name: 'Colar longuinho pedra ônix',
    category: 'Colares',
    price: 'R$ 74,90',
    tagline: 'Alongamento visual com o charme atemporal do ônix.',
    desc: 'Versátil e moderno, o comprimento alongado cria uma linha elegante no visual, destacando a pedra ônix como ponto focal sofisticado.',
    image: 'image/colarlonguinho.jpg'
  },
  {
    id: '44',
    ativo: true,
    name: 'Brinco pedra ônix tamanho PP',
    category: 'Brincos',
    price: 'R$ 24,90',
    tagline: 'Discrição e elegância em tamanho minimalista.',
    desc: 'Pequeno, leve e extremamente versátil. Ideal para o segundo ou terceiro furo, ou para quem prefere um ponto de cor escuro sutil no dia a dia.',
    image: 'image/brincopedrapp.jpg'
  },
  {
    id: '45',
    ativo: true,
    name: 'Brinco pedra ônix tamanho P',
    category: 'Brincos',
    price: 'R$ 29,90',
    tagline: 'O equilíbrio perfeito entre delicadeza e presença.',
    desc: 'No tamanho P, este brinco destaca o brilho profundo da pedra ônix com conforto absoluto, sendo um item coringa indispensável no porta-joias.',
    image: 'image/brincopedrap.jpg'
  },
  {
    id: '46',
    ativo: true,
    name: 'Brinco argola zircônia tamanho P',
    category: 'Brincos',
    price: 'R$ 55,98',
    tagline: 'Brilho contínuo em uma argola prática e delicada.',
    desc: 'Compacta e luminosa, esta argola cravejada em zircônias traz sofisticação imediata ao rosto, perfeita para uso diário ou composições modernas.',
    image: 'image/brincoargolap.jpg'
  },
  {
    id: '47',
    ativo: true,
    name: 'Brinco argola fecho italiano',
    category: 'Brincos',
    price: 'R$ 54,98',
    tagline: 'Praticidade, segurança e acabamento impecável.',
    desc: 'Com fecho italiano que dispensa tarraxas e garante encaixe perfeito na orelha, esta argola une conforto superior e design clássico.',
    image: 'image/brincoargolafeche.jpg'
  },
  {
    id: '48',
    ativo: false,
    name: 'Brinco argola lisa tamanho M',
    category: 'Brincos',
    price: 'R$ 68,99',
    tagline: 'O essencial clássico com brilho polido espelhado.',
    desc: 'Uma argola de tamanho médio com superfície lisa e acabamento de alto padrão. A peça chave que combina com absolutamente todas as ocasiões.',
    image: 'image/brincoargolalisa.jpg'
  },
  {
    id: '49',
    ativo: true,
    name: 'Brinco argola navete tamanho P',
    category: 'Brincos',
    price: 'R$ 54,98',
    tagline: 'Lapidação navete trazendo charme e luminosidade sutil.',
    desc: 'Com pedras em formato navete que valorizam o contorno da argola, esta peça pequena oferece um brilho refinado e super elegante.',
    image: 'image/brincoargolanavetep.jpg'
  },
  {
    id: '50',
    ativo: true,
    name: 'Brinco argola navete tamanho G',
    category: 'Brincos',
    price: 'R$ 74,98',
    tagline: 'Presença marcante com a sofisticação da lapidação navete.',
    desc: 'Em tamanho grande e leve, esta argola destaca o desenho alongado das pedras navete, criando um efeito luminoso deslumbrante a cada movimento.',
    image: 'image/brincoargolanaveteg.jpg'
  },
  {
    id: '51',
    ativo: true,
    name: 'Brinco argola zircônia F',
    category: 'Brincos',
    price: 'R$ 59,98',
    tagline: 'Design delicado com cravação brilhante de zircônias.',
    desc: 'Leve e versátil, esta argola traz o brilho intenso das zircônias em uma estrutura confortável para acompanhar você do trabalho ao lazer.',
    image: 'image/brincoargolazirconia.jpg'
  },
  {
    id: '52',
    ativo: true,
    name: 'Brinco triângulo zircônia',
    category: 'Brincos',
    price: 'R$ 44,90',
    tagline: 'Geometria moderna com um toque sutil de brilho.',
    desc: 'O formato triangular traz um ar contemporâneo e despojado, enquanto as zircônias garantem a delicadeza e o requinte da peça.',
    image: 'image/brincotriangulo.jpg'
  },
  {
    id: '53',
    ativo: true,
    name: 'Brinco coração argola',
    category: 'Brincos',
    price: 'R$ 59,98',
    tagline: 'O clássico da argola reinventado em formato romântico.',
    desc: 'Unindo a praticidade das argolas ao simbolismo apaixonante do coração, este brinco emoldura o rosto com suavidade e estilo.',
    image: 'image/brincocoracao.jpg'
  },
  {
    id: '54',
    ativo: true,
    name: 'Brinco cavalo',
    category: 'Brincos',
    price: 'R$ 59,98',
    tagline: 'Estilo e autenticidade inspirados na natureza.',
    desc: 'Com acabamento detalhado e tamanho confortável, este brinco celebra a elegância e a força do cavalo em uma semijoia cheia de charme.',
    image: 'image/brincocavalo.jpg'
  },
  {
    id: '55',
    ativo: true,
    name: 'Brinco gota zircônia negra',
    category: 'Brincos',
    price: 'R$ 74,98',
    tagline: 'Sofisticação noturna e brilho intenso da zircônia negra.',
    desc: 'O formato clássico de gota ganha um toque de ousadia e luxo com a zircônia negra, refletindo nuances profundas e elegantes.',
    image: 'image/brincogotazirconia.jpg'
  },
  {
    id: '56',
    ativo: true,
    name: 'Brinco rosa negra',
    category: 'Brincos',
    price: 'R$ 79,98',
    tagline: 'Romantismo dramático com acabamento impecável.',
    desc: 'Esculpido com detalhes delicados de pétalas, o Brinco Rosa Negra é uma peça de destaque que traz personalidade e requinte imediato ao look.',
    image: 'image/brincorosa.jpg'
  },
  {
    id: '57',
    ativo: true,
    name: 'Brinco minimalista',
    category: 'Brincos',
    price: 'R$ 54,98',
    tagline: 'A elegância pura dos traços simples e modernos.',
    desc: 'Leve, discreto e atemporal. Perfeito para quem busca uma semijoia versátil para o cotidiano ou para harmonizar com colares mais elaborados.',
    image: 'image/brincominimalista2.jpg'
  },
  {
    id: '58',
    ativo: true,
    name: 'Brinco laço navete',
    category: 'Brincos',
    price: 'R$ 74,98',
    tagline: 'Delicadeza feminina com o brilho refinado das pedras navete.',
    desc: 'O formato de laço ganha vida e luminosidade através da combinação de pedras navete, criando uma joia encantadora e sofisticada.',
    image: 'image/brincolaconavete.jpg'
  },
  {
    id: '59',
    ativo: true,
    name: 'Brinco coração delicado',
    category: 'Brincos',
    price: 'R$ 64,98',
    tagline: 'Suavidade e brilho em um detalhe apaixonante.',
    desc: 'Com proporções harmoniosas e acabamento polido, este brinco de coração ilumina o rosto com sutileza e romantismo.',
    image: 'image/brincocoracaodelicado.jpg'
  },
  {
    id: '60',
    ativo: false,
    name: 'Brinco argola quadrada tamanho P',
    category: 'Brincos',
    price: 'R$ 59,98',
    tagline: 'Linhas geométricas modernas em tamanho compacto.',
    desc: 'Uma releitura contemporânea da argola tradicional. O formato quadrado tamanho P oferece estilo e personalidade com total conforto.',
    image: 'image/brincoargolaquadradap.jpg'
  },
  {
    id: '61',
    ativo: true,
    name: 'Brinco argola quadrada tamanho M',
    category: 'Brincos',
    price: 'R$ 74,98',
    tagline: 'Arquitetura moderna e elegância na medida certa.',
    desc: 'Com ângulos suaves e brilho impecável, a argola quadrada média destaca o rosto com sofisticação e um toque fashionista.',
    image: 'image/brincoargolaquadradam.jpg'
  },
  {
    id: '62',
    ativo: true,
    name: 'Brinco argola quadrada tamanho G',
    category: 'Brincos',
    price: 'R$ 84,98',
    tagline: 'Imponência e estilo contemporâneo de alto impacto.',
    desc: 'Para quem ama acessórios marcantes, esta argola quadrada grande combina leveza estrutural com um visual arrojado e elegante.',
    image: 'image/brincoargolaquadradag.jpg'
  },
  {
    id: '63',
    ativo: true,
    name: 'Brinco pérola ródio branco',
    category: 'Brincos',
    price: 'R$ 68,98',
    tagline: 'A união clássica entre a pérola e o brilho frio do ródio branco.',
    desc: 'Atemporal e refinado, este brinco combina a suavidade natural da pérola com o acabamento espelhado do ródio branco, ideal para ocasiões especiais.',
    image: 'image/brincoperola.jpg'
  },
  {
    id: '64',
    ativo: true,
    name: 'Brinco laço',
    category: 'Brincos',
    price: 'R$ 56,90',
    tagline: 'Um toque doce e elegante para o seu visual.',
    desc: 'Com acabamento liso e curvas delicadas, o Brinco Laço é uma peça leve e encantadora que traz feminilidade a qualquer produção.',
    image: 'image/brincolaco.jpg'
  },
  {
    id: '65',
    ativo: true,
    name: 'Brinco gota alongado',
    category: 'Brincos',
    price: 'R$ 69,98',
    tagline: 'Silhueta esguia que valoriza e alonga o pescoço.',
    desc: 'Com design fluido e sofisticado, o formato de gota alongada cria movimento elegante e leveza, perfeito para produções refinadas.',
    image: 'image/brincogotaalongado.jpg'
  },
  {
    id: '66',
    ativo: true,
    name: 'Brinco de zircônia argola média',
    category: 'Brincos',
    price: 'R$ 74,98',
    tagline: 'Luminosidade intensa em uma argola versátil e clássica.',
    desc: 'Cravejada com zircônias de alto brilho, esta argola de tamanho médio é a escolha certa para iluminar o rosto com elegância em qualquer momento.',
    image: 'image/brincodezirconia.jpg'
  },
  {
    id: '67',
    ativo: true,
    name: 'Brinco pérola minimalista tamanho G',
    category: 'Brincos',
    price: 'R$ 64,98',
    tagline: 'Proporção marcante com a pureza clássica da pérola.',
    desc: 'Destaque para a pérola em tamanho maior com montagem minimalista, unindo presença visual e sobriedade em uma peça inesquecível.',
    image: 'image/brincoperolag.jpg'
  },
  {
    id: '68',
    ativo: true,
    name: 'Bracelete liso minimalista',
    category: 'Pulseiras',
    price: 'R$ 129,90',
    tagline: 'Sofisticação arquitetônica e brilho espelhado no pulso.',
    desc: 'Com design rígido, clean e acabamento polido impecável, este bracelete é uma peça coringa que eleva qualquer visual, usado sozinho ou em mix de pulseiras.',
    image: 'image/braceleteliso.jpg'
  },
  {
    id: '69',
    ativo: true,
    name: 'Bracelete zircônia ônix',
    category: 'Pulseiras',
    price: 'R$ 139,90',
    tagline: 'O contraste luxuoso entre o brilho da zircônia e a profundidade do ônix.',
    desc: 'Um bracelete de presença refinada que combina detalhes em zircônia com o tom intenso do ônix, trazendo elegância imediata ao pulso.',
    image: 'image/braceletezirconia.jpg'
  },

  /* infantis */
  {
    id: '70',
    ativo: true,
    name: 'Pulseira infantil borboleta',
    category: 'Infantis',
    price: 'R$ 54,98',
    tagline: 'Delicadeza e encanto pensados para as pequenas.',
    desc: 'Com pingente gracioso de borboleta e corrente leve, esta pulseira infantil oferece conforto, segurança e um brilho doce para momentos especiais.',
    image: 'image/pulseirainfantil.jpg'
  },
  {
    id: '71',
    ativo: true,
    name: 'Pulseira ródio branco',
    category: 'Pulseiras',
    price: 'R$ 54,98',
    tagline: 'Leveza, brilho intenso e conforto para o seu dia a dia.',
    desc: 'Semijoia hipoalergênica banhada a ródio branco, pensada para unir resistência e suavidade. Um acessório clássico que combina facilmente com relógios e outras pulseiras.',
    image: 'image/pulseirarodio.jpg'
  },
  {
    id: '72',
    ativo: true,
    name: 'Brinco trio delicado na prata 925',
    category: 'Brincos',
    price: 'R$ 129,90',
    tagline: 'Pureza da prata 925 em três opções encantadoras.',
    desc: 'Confeccionado em prata 925 legítima, este trio oferece versatilidade e segurança para as orelhas sensíveis, com designs delicados e atemporais.',
    image: 'image/brincotrioinfantil.jpg'
  },
  {
    id: '73',
    ativo: true,
    name: 'Brinco ponto de luz prata 925',
    category: 'Brincos',
    price: 'R$ 89,90',
    tagline: 'Um pequeno brilho eterno em prata 925.',
    desc: 'Clássico, leve e seguro. Feito em prata 925, este ponto de luz é ideal para quem busca delicadeza absoluta no dia a dia.',
    image: 'image/brincoponto.jpg'
  },
  {
    id: '74',
    ativo: true,
    name: 'Brinco coração vazado prata 925',
    category: 'Brincos',
    price: 'R$ 59,98',
    tagline: 'Contorno suave e romântico em prata 925.',
    desc: 'Com desenho leve de coração vazado e acabamento em prata 925, este brinco une conforto, durabilidade e um visual meigo.',
    image: 'image/brincocoracaovazado.jpg'
  },
  {
    id: '75',
    ativo: true,
    name: 'Brinco trio delicado',
    category: 'Brincos',
    price: 'R$ 54,98',
    tagline: 'Três pares cheios de charme para variar todos os dias.',
    desc: 'Conjunto leve e versátil com três modelos delicados, perfeito para o uso no dia a dia ou para composições sutis em múltiplos furos.',
    image: 'image/brincotriodelicado.jpg'
  },
  {
    id: '76',
    ativo: true,
    name: 'Brinco trio coração vazado',
    category: 'Brincos',
    price: 'R$ 64,98',
    tagline: 'Romantismo em dose tripla com leveza e conforto.',
    desc: 'Trio encantador de corações vazados em tamanhos graduais, proporcionando um ajuste confortável e um visual delicado.',
    image: 'image/brincotriocoracao.jpg'
  },
  {
    id: '77',
    ativo: true,
    name: 'Brinco Helo estrelinha',
    category: 'Infantis',
    price: 'R$ 54,98',
    tagline: 'Um toque mágico de brilho inspirado nas estrelas.',
    desc: 'Pequeno, leve e encantador, o Brinco Helo Estrelinha foi desenhado para trazer doçura e luminosidade com total conforto.',
    image: 'image/brincohelo.jpg'
  },
  {
    id: '78',
    ativo: true,
    name: 'Brinco coração botão',
    category: 'Infantis',
    price: 'R$ 54,98',
    tagline: 'Encaixe perfeito e suave para o dia a dia.',
    desc: 'Em formato botão que se acomoda suavemente à orelha sem enganchar, este brinco de coração oferece segurança e delicadeza.',
    image: 'image/brincocoracaobotao.jpg'
  },
  {
    id: '79',
    ativo: true,
    name: 'Brinco pontinho de luz negra',
    category: 'Infantis',
    price: 'R$ 39,90',
    tagline: 'Um detalhe discreto com brilho escuro sofisticado.',
    desc: 'Minimalista e versátil, este pontinho de luz traz a elegância do tom escuro em uma peça leve, ideal para uso contínuo ou segundo furo.',
    image: 'image/brincopontinho.jpg'
  },
  {
    id: '80',
    ativo: true,
    name: 'Brinco peixinho',
    category: 'Infantis',
    price: 'R$ 24,90',
    tagline: 'Diversão e delicadeza em um design lúdico.',
    desc: 'Com formato gracioso de peixinho e acabamento suave, é uma opção encantadora, leve e confortável para o público infantil.',
    image: 'image/brincopeixinho.jpg'
  },
  {
    id: '81',
    ativo: true,
    name: 'Coraçãozinho entrelaço',
    category: 'Infantis',
    price: 'R$ 39,98',
    tagline: 'Traços delicados que simbolizam carinho e união.',
    desc: 'Pequeno e cheio de significado, este brinco apresenta um coração entrelaçado com acabamento polido e confortável para todas as idades.',
    image: 'image/brincocoracaozinho.jpg'
  },
  {
    id: '82',
    ativo: true,
    name: 'Trevinho pedra ônix',
    category: 'Infantis',
    price: 'R$ 59,98',
    tagline: 'Um amuleto delicado de sorte e elegância.',
    desc: 'Em tamanho compacto e encantador, o trevinho com pedra ônix combina charme discreto, proteção simbólica e acabamento impecável.',
    image: 'image/brincotrevinho.jpg'
  },
  {
    id: '83',
    ativo: true,
    name: 'Brinco argola pérola',
    category: 'Brincos',
    price: 'R$ 76,98',
    tagline: 'O charme clássico das pérolas aliado à leveza da argola.',
    desc: 'Uma releitura delicada e atemporal que une o brilho suave das pérolas ao movimento elegante das argolas. Uma peça feminina e versátil para iluminar produções do dia a dia ou eventos.',
    image: 'image/brincoargolaperola.jpg'
  },
  {
    id: '84',
    ativo: true,
    name: 'Brinco trevo madrepérola',
    category: 'Brincos',
    price: 'R$ 74,98',
    tagline: 'Delicadeza natural e sorte em um design icônico.',
    desc: 'Com acabamento em madrepérola de brilho furta-cor sutil, o formato de trevo traz sofisticação e suavidade ao rosto. Uma semijoia refinada e coringa para todas as ocasiões.',
    image: 'image/brincotrevomadre.jpg'
  },
  {
    id: '85',
    ativo: true,
    name: 'Brinco infantil trevo colorido',
    category: 'Infantis',
    price: 'R$ 56,98',
    tagline: 'Alegria, cor e delicadeza pensadas para as pequenas.',
    desc: 'Pequeno, leve e encantador, este brinco traz o formato lúdico de trevo com detalhes coloridos que iluminam o visual infantil com muito conforto e segurança.',
    image: 'image/brincoinfantiltrevo.jpg'
  },
  {
    id: '86',
    ativo: true,
    name: 'Brinco argola infantil ponto de luz',
    category: 'Infantis',
    price: 'R$ 54,90',
    tagline: 'Brilho sutil e encaixe seguro para acompanhar cada momento.',
    desc: 'Desenvolvida especialmente para o público infantil, esta argolinha compacta apresenta um delicado ponto de luz que oferece conforto absoluto e charme na medida certa.',
    image: 'image/brincoargolainfantil.jpg'
  },
  {
    id: '87',
    ativo: true,
    name: 'Conjunto trevo zircônia',
    category: 'Conjuntos',
    price: 'R$ 139,90',
    tagline: 'Harmonia e brilho intenso no símbolo clássico da sorte.',
    desc: 'Composto por colar e par de brincos em formato de trevo cravejados com zircônias, este conjunto oferece elegância completa para transformar o visual ou presentear alguém especial.',
    image: 'image/conjuntotrevozirconia.jpg'
  },
  {
    id: '88',
    ativo: true,
    name: 'Pulseira ponto de cristal',
    category: 'Pulseiras',
    price: 'R$ 119,98',
    tagline: 'Brilho delicado e constante que acompanha o movimento do pulso.',
    desc: 'Com pontos de cristal distribuídos ao longo da corrente, esta pulseira traz luminosidade na medida certa e caimento leve. Uma peça elegante e fácil de combinar no dia a dia ou em produções mais arrumadas.',
    image: 'image/pulseiraponto.jpg'
  },
  {
    id: '89',
    ativo: true,
    name: 'Colar luz',
    category: 'Colares',
    price: 'R$ 119,90',
    tagline: 'Um ponto de brilho elegante para iluminar o colo.',
    desc: 'Com proposta clean e refinada, o Colar Luz valoriza o decote com delicadeza e luminosidade equilibrada. Versátil para usar sozinho ou em composições com outras correntes.',
    image: 'image/colarluz.jpg'
  },
  {
    id: '90',
    ativo: true,
    name: 'Anel trevo',
    category: 'Anéis',
    price: 'R$ 99,90',
    tagline: 'O charme clássico do trevo em um design cheio de significado.',
    desc: 'Com formato de trevo que une delicadeza e personalidade, este anel traz um toque simbólico e sofisticado às mãos. Ideal para compor o visual diário ou presentear.',
    image: 'image/aneltrevo.jpg'
  },
  {
    id: '91',
    ativo: true,
    name: 'Anel meia aliança delicado',
    category: 'Anéis',
    price: 'R$ 89,90',
    tagline: 'Elegância atemporal para destacar o visual com sutileza.',
    desc: 'Com visual clássico e acabamento refinado, a meia aliança traz brilho equilibrado e conforto no uso. Uma escolha versátil para usar sozinha ou acompanhada de outros anéis.',
    image: 'image/anelmeia.jpg'
  },
  {
    id: '92',
    ativo: true,
    name: 'Anel entre laços cristal',
    category: 'Anéis',
    price: 'R$ 99,90',
    tagline: 'Traços suaves e brilho cristalino em um desenho romântico.',
    desc: 'O entrelaçado delicado ganha luminosidade com o toque cristalino, criando uma peça feminina e graciosa para as mãos. Perfeito para quem busca charme sem excessos.',
    image: 'image/anelentrelacos.jpg'
  },
  {
    id: '93',
    ativo: true,
    name: 'Anel meia aliança',
    category: 'Anéis',
    price: 'R$ 79,99',
    tagline: 'Delicadeza e brilho discreto para o dia a dia.',
    desc: 'Modelo de meia aliança com visual leve e fácil de combinar em diferentes produções. Uma peça coringa que adiciona elegância natural às mãos em qualquer ocasião.',
    image: 'image/anelmeiaalianca.jpg'
  },
  {
    id: '94',
    ativo: true,
    name: 'Conjunto coração cristal delicado',
    category: 'Conjuntos',
    price: 'R$ 129,98',
    tagline: 'Romance e brilho cristalino em perfeita harmonia.',
    desc: 'Composto por peças coordenadas em formato de coração com brilho cristalino, este conjunto traz unidade visual e delicadeza. Ótima opção para presentear ou valorizar produções especiais.',
    image: 'image/conjuntocoracaocristal.jpg'
  },
  {
    id: '95',
    ativo: true,
    name: 'Pulseira safira',
    category: 'Pulseiras',
    price: 'R$ 139,90',
    tagline: 'A nobreza do tom safira em uma peça de presença refinada.',
    desc: 'Com destaque para a tonalidade safira, esta pulseira combina sofisticação e um toque de cor marcante no pulso. Ideal para elevar looks clássicos ou noturnos com elegância.',
    image: 'image/pulseirasafira.jpg'
  },
  {
    id: '96',
    ativo: true,
    name: 'Pulseira coração',
    category: 'Pulseiras',
    price: 'R$ 139,90',
    tagline: 'Afeto e feminilidade em um detalhe cheio de charme.',
    desc: 'Com o simbolismo do coração em destaque, esta pulseira une delicadeza e presença suave no pulso. Uma semijoia afetiva para o dia a dia ou para presentear alguém querido.',
    image: 'image/pulseiracoracao.jpg'
  },
  {
    id: '97',
    ativo: true,
    name: 'Pulseira Angel',
    category: 'Pulseiras',
    price: 'R$ 139,98',
    tagline: 'Leveza, brilho e sofisticação em cada detalhe.',
    desc: 'A Pulseira Angel apresenta acabamento cuidado e design elegante que ilumina o pulso com suavidade. Uma peça marcante na medida certa para acompanhar diferentes estilos.',
    image: 'image/pulseiraangel.jpg'
  },
  {
    id: '98',
    ativo: true,
    name: 'Pulseira trevo ônix luz',
    category: 'Pulseiras',
    price: 'R$ 119,98',
    tagline: 'O contraste marcante do ônix com pontos de brilho.',
    desc: 'Unindo o formato de trevo, a profundidade do ônix e pontos de luz, esta pulseira entrega sofisticação e personalidade. Versátil para transitar entre o casual e o elegante.',
    image: 'image/pulseiratrevo.jpg'
  },
  {
    id: '99',
    ativo: true,
    name: 'Pulseira borboleta',
    category: 'Pulseiras',
    price: 'R$ 89,90',
    tagline: 'Leveza e delicadeza inspiradas na natureza.',
    desc: 'Com o charme gracioso da borboleta, esta pulseira traz um visual suave, feminino e cheio de encanto. Perfeita para composições leves no dia a dia.',
    image: 'image/pulseiraborboleta.jpg'
  },
  {
    id: '100',
    ativo: true,
    name: 'Colar coração vazado',
    category: 'Colares',
    price: 'R$ 89,90',
    tagline: 'Romantismo leve com desenho vazado cheio de graça.',
    desc: 'O pingente de coração vazado cria um efeito delicado e arejado no colo, trazendo feminilidade sem pesar no visual. Fácil de usar sozinho ou em mix de colares.',
    image: 'image/colarcoracao.jpg'
  },
  {
    id: '101',
    ativo: true,
    name: 'Pulseira estrela colorida',
    category: 'Pulseiras',
    price: 'R$ 75,98',
    tagline: 'Um toque vibrante e alegre para iluminar o pulso.',
    desc: 'Com estrelas coloridas que trazem leveza e descontração, esta pulseira adiciona um detalhe divertido e delicado ao visual. Ótima para o dia a dia ou para presentear.',
    image: 'image/pulseiraestrela.jpg'
  },
  {
    id: '102',
    ativo: true,
    name: 'Colar estrela colorida',
    category: 'Colares',
    price: 'R$ 99,98',
    tagline: 'Cor e brilho sutil para trazer leveza ao visual.',
    desc: 'Com o charme das estrelas em tons coloridos, este colar ilumina o colo com delicadeza e um toque criativo. Ideal para quem gosta de peças alegres e fáceis de combinar.',
    image: 'image/colarestrela.jpg'
  },
  {
    id: '103',
    ativo: true,
    name: 'Pulseira ponto de luz',
    category: 'Pulseiras',
    price: 'R$ 139,98',
    tagline: 'Brilho refinado e clássico para qualquer ocasião.',
    desc: 'Com ponto de luz de destaque e acabamento elegante, esta pulseira oferece brilho sutil e sofisticação atemporal. Uma peça essencial para acompanhar diferentes produções.',
    image: 'image/pulseirapontodeluz.jpg'
  },
  {
    id: '104',
    ativo: true,
    name: 'Pulseira olho de gato',
    category: 'Pulseiras',
    price: 'R$ 139,98',
    tagline: 'Efeito luminoso singular e elegância marcante no pulso.',
    desc: 'Com o brilho característico do efeito olho de gato, esta pulseira chama atenção pela profundidade e refinamento. Uma peça diferenciada para valorizar looks com estilo.',
    image: 'image/pulseiraolho.jpg'
  },
  {
    id: '105',
    ativo: true,
    name: 'Pulseira trevo ponto de luz',
    category: 'Pulseiras',
    price: 'R$ 99,98',
    tagline: 'Simbolismo do trevo aliado ao brilho suave do ponto de luz.',
    desc: 'Combinando a delicadeza do trevo com o brilho discreto do ponto de luz, esta pulseira traz elegância e significado ao pulso. Perfeita para uso diário ou para presentear.',
    image: 'image/pulseiratrevoponto.jpg'
  }
];

/* ---------- FOTO INDISPONÍVEL ----------
   Se a foto de uma peça (ou da vendedora) não carregar, aparece este aviso neutro,
   em vez de uma foto de outra pessoa ou de outra joia. */
const IMG_INDISPONIVEL = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
  '<rect width="400" height="300" fill="#F7F2E8"/>' +
  '<text x="200" y="158" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#8A6420">Foto em breve</text>' +
  '</svg>'
);

/* ---------- ELEMENTOS DA PÁGINA ---------- */
const grid = document.getElementById('productsGrid');
const loadMoreWrap = document.getElementById('loadMoreWrap');
const searchInput = document.getElementById('searchInput');
const filterWrap = document.getElementById('filterToggle').parentElement;
const filterToggle = document.getElementById('filterToggle');
const filterArrow = document.getElementById('filterArrow');
const filtersContainer = document.getElementById('categoryFilters');

const modal = document.getElementById('productModal');
const modalImg = document.getElementById('modalImg');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalTagline = document.getElementById('modalTagline');
const modalPrice = document.getElementById('modalPrice');
const modalDesc = document.getElementById('modalDesc');
const modalWhatsapp = document.getElementById('modalWhatsappBtn');
const modalClose = document.getElementById('modalClose');
const modalFav = document.getElementById('modalFav');
const modalShare = document.getElementById('modalShare');
const modalShareMsg = document.getElementById('modalShareMsg');

const sortToggle = document.getElementById('sortToggle');
const sortMenu = document.getElementById('sortMenu');
const sortLabel = document.getElementById('sortLabel');
const sortArrow = document.getElementById('sortArrow');
const favToggle = document.getElementById('favToggle');
const favCount = document.getElementById('favCount');
const favBar = document.getElementById('favBar');
const favBarText = document.getElementById('favBarText');
const favWhatsapp = document.getElementById('favWhatsapp');
const favClear = document.getElementById('favClear');
const secaoColecao = document.getElementById('colecao');
const contador = document.getElementById('contadorPecas');
const favFloat = document.getElementById('favFloat');
const favFloatCount = document.getElementById('favFloatCount');
const toast = document.getElementById('toast');
const toastTexto = document.getElementById('toastTexto');
const toastAcao = document.getElementById('toastAcao');
const resetBar = document.getElementById('resetBar');
const resetText = document.getElementById('resetText');
const resetBtn = document.getElementById('resetBtn');

let activeCategory = 'Todas';
let quantidadeVisivel = LIMITE_INICIAL; // quantas peças estão à mostra (cresce a cada "Ver mais")
let ultimoFoco = null;
let fecharModalTimer = null;
let ordenacao = 'padrao';
let mostrarFavoritos = false;
let pecaAbertaId = null;

// Valor numérico de cada peça (para ordenar e filtrar por preço)
products.forEach(p => { p._valor = valorNumerico(p.price); });
let favoritos = carregarFavoritos();

/* ---------- FUNÇÕES AUXILIARES ---------- */
function escapeHTML(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizar(texto) {
  return String(texto)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function mensagemWhatsApp(p) {
  if (p.whatsappText) return p.whatsappText;
  const infoPreco = p.price ? ` (${p.price})` : '';
  return `Olá! Gostaria de consultar a disponibilidade da peça “${p.name}”${infoPreco}.`;
}

function linkWhatsApp(p) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagemWhatsApp(p))}`;
}

function linkWhatsAppGeral() {
  const texto = `Olá! Vim pelo catálogo da ${NOME_LOJA} e gostaria de mais informações.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}

// Mostra o número no formato (49) 99999-9999
function numeroFormatado() {
  const n = WHATSAPP_NUMBER.replace(/\D/g, '');
  const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : `+${n}`;
}

function movimentoReduzido() {
  // true quando o visitante desligou as animações (rodapé): rolagens passam a ser instantâneas
  return document.documentElement.classList.contains('sem-efeitos');
}

/* ---------- PREÇO, FAVORITOS E LINK DA PEÇA ---------- */
const ICONE_CORACAO = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
const TEXTO_COPIAR = 'Copiar link da peça';
const ROTULOS_ORDEM = { padrao: 'Ordenar: padrão', menor: 'Menor preço', maior: 'Maior preço' };

function setMenuOrdenar(aberto) {
  sortMenu.classList.toggle('active', aberto);
  sortToggle.setAttribute('aria-expanded', String(aberto));
  sortArrow.textContent = aberto ? '▴' : '▾';
}

// Deixa o rótulo do botão e a opção marcada iguais à ordenação atual
function atualizarMenuOrdenar() {
  sortLabel.textContent = ROTULOS_ORDEM[ordenacao];
  sortMenu.querySelectorAll('[data-sort]').forEach(opcao => {
    const ativa = opcao.dataset.sort === ordenacao;
    opcao.classList.toggle('active', ativa);
    opcao.setAttribute('aria-selected', String(ativa));
  });
}

function produtoPorId(id) {
  return products.find(p => p.id === id && p.ativo !== false);
}

// 'R$ 64,98' vira 64.98 (sem preço = null)
function valorNumerico(preco) {
  if (!preco) return null;
  const n = parseFloat(String(preco).replace(/[^\d,]/g, '').replace(',', '.'));
  return Number.isNaN(n) ? null : n;
}

function carregarFavoritos() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS) || '[]');
    if (Array.isArray(salvo)) return salvo.filter(id => typeof id === 'string' && produtoPorId(id));
  } catch (e) { /* sem armazenamento: começa com a lista vazia */ }
  return [];
}

function salvarFavoritos() {
  try { localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos)); } catch (e) { /* ignora */ }
}

function aplicarEstadoFavorito(botao, ativo, nome) {
  botao.classList.toggle('is-fav', ativo);
  botao.setAttribute('aria-pressed', String(ativo));
  botao.setAttribute('aria-label', ativo ? `Remover ${nome} dos favoritos` : `Favoritar ${nome}`);
}

// Deixa todos os corações (cards e janela da peça) iguais à lista salva
function sincronizarBotoesFavorito() {
  document.querySelectorAll('[data-fav]').forEach(botao => {
    const p = produtoPorId(botao.dataset.fav);
    if (p) aplicarEstadoFavorito(botao, favoritos.includes(p.id), p.name);
  });
}

function alternarFavorito(id) {
  const i = favoritos.indexOf(id);
  const adicionou = i < 0;
  if (adicionou) favoritos.push(id);
  else favoritos.splice(i, 1);
  salvarFavoritos();

  if (mostrarFavoritos) renderProdutos(Infinity); // a peça desmarcada sai da lista
  sincronizarBotoesFavorito();
  atualizarBarraFavoritos();

  if (adicionou) {
    pulsarCoracao(id);
    mostrarToast('Adicionada aos favoritos', 'Ver lista', entrarFavoritos);
  } else {
    mostrarToast('Removida dos favoritos');
  }
}

function linkWhatsAppFavoritos() {
  const lista = favoritos.map(produtoPorId).filter(Boolean);
  const cabecalho = `Olá! Vim pelo catálogo da ${NOME_LOJA} e gostaria de consultar a disponibilidade destas peças:\n\n`;
  let corpo = '';
  let incluidas = 0;
  for (const p of lista) {
    const linha = `${incluidas + 1}. ${p.name}${p.price ? ` (${p.price})` : ''}\n`;
    if (encodeURIComponent(cabecalho + corpo + linha).length > 3000) break;
    corpo += linha;
    incluidas++;
  }
  const resto = lista.length - incluidas;
  const rodape = resto > 0 ? `\n... e mais ${resto} peça(s) da minha lista.` : '';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(cabecalho + corpo + rodape)}`;
}

function atualizarBarraFavoritos() {
  const n = favoritos.length;
  favCount.textContent = String(n);
  favToggle.setAttribute('aria-pressed', String(mostrarFavoritos));
  favToggle.classList.toggle('active', mostrarFavoritos);
  secaoColecao.classList.toggle('modo-favoritos', mostrarFavoritos); // esconde busca/filtros na tela de favoritos

  favFloat.hidden = n === 0;
  favFloatCount.textContent = String(n);
  favFloat.setAttribute('aria-label', `Ver meus favoritos (${n})`);

  const mostrarBarra = mostrarFavoritos && n > 0;
  favBar.hidden = !mostrarBarra;
  if (mostrarBarra) {
    favBarText.textContent = n === 1 ? 'Você marcou 1 peça.' : `Você marcou ${n} peças.`;
    favWhatsapp.href = linkWhatsAppFavoritos();
  }
}

// Lista o que está filtrando o catálogo agora (categoria, favoritos, busca, ordem)
function filtrosAtivos() {
  const itens = [];
  if (mostrarFavoritos) itens.push('seus favoritos');
  else if (activeCategory !== 'Todas') itens.push(activeCategory);

  const busca = searchInput.value.trim();
  if (busca) itens.push(`busca “${busca}”`);

  if (ordenacao === 'menor') itens.push('menor preço');
  if (ordenacao === 'maior') itens.push('maior preço');
  return itens;
}

function atualizarBarraReset() {
  const itens = filtrosAtivos();
  resetBar.hidden = itens.length === 0;
  resetText.hidden = mostrarFavoritos; // na tela de favoritos só fica o botão de voltar
  if (itens.length) resetText.textContent = `Mostrando: ${itens.join(' · ')}`;
}

// Volta ao catálogo completo: tira categoria, favoritos, busca e ordenação
function resetarFiltros() {
  activeCategory = 'Todas';
  mostrarFavoritos = false;
  ordenacao = 'padrao';
  atualizarMenuOrdenar();
  searchInput.value = '';
  quantidadeVisivel = LIMITE_INICIAL;
  renderFiltros();
  renderProdutos();
  setMenuFiltros(false);

  const alvo = document.querySelector('.filter-bar');
  if (alvo) alvo.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'start' });
}

// Cada card entra (fade + subida) quando aparece na tela; os que aparecem juntos entram em sequência
let observadorCards = null;
function observarCards() {
  if (observadorCards) observadorCards.disconnect();
  const novos = grid.querySelectorAll('.product.aguardando');
  if (!novos.length) return;

  if (!observadorCards) {
    observadorCards = new IntersectionObserver(entradas => {
      entradas
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((entrada, k) => {
          const card = entrada.target;
          card.style.setProperty('--stagger-delay', `${Math.min(k, 5) * 70}ms`);
          card.classList.remove('aguardando');
          card.classList.add('animate-in');
          observadorCards.unobserve(card);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  }
  novos.forEach(card => observadorCards.observe(card));
}

// Aviso rápido na parte de baixo da tela
let toastTimer = null;
let toastAcaoFn = null;

function esconderToast() {
  toast.classList.remove('is-open');
}

function mostrarToast(texto, rotuloAcao, acao) {
  toastTexto.textContent = texto;
  toastAcaoFn = acao || null;
  toastAcao.hidden = !acao;
  if (acao) toastAcao.textContent = rotuloAcao;
  toast.classList.add('is-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(esconderToast, 3600);
}

// Coração que "estoura" ao favoritar
function pulsarCoracao(id) {
  document.querySelectorAll('[data-fav]').forEach(botao => {
    if (botao.dataset.fav !== id) return;
    botao.classList.remove('pulsar');
    void botao.offsetWidth; // reinicia a animação
    botao.classList.add('pulsar');
    botao.addEventListener('animationend', () => botao.classList.remove('pulsar'), { once: true });
  });
}

// Abre a tela de favoritos (usado pelo botão "Favoritos", pelo coração flutuante e pelo aviso)
function entrarFavoritos() {
  if (modal.classList.contains('active')) fecharModal();
  mostrarFavoritos = true;
  searchInput.value = '';
  ordenacao = 'padrao';
  atualizarMenuOrdenar();
  setMenuFiltros(false);
  setMenuOrdenar(false);
  quantidadeVisivel = LIMITE_INICIAL;
  renderProdutos();
  resetBar.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'start' });
}

function linkDaPeca(id) {
  return `${location.origin}${location.pathname}#peca-${id}`;
}

function copiarTextoAntigo(texto) {
  const campo = document.createElement('textarea');
  campo.value = texto;
  campo.setAttribute('readonly', '');
  campo.classList.add('sr-only');
  document.body.appendChild(campo);
  campo.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  campo.remove();
  return ok;
}

// Abre a peça quando o endereço termina em #peca-NUMERO (link compartilhado)
function abrirPelaHash() {
  const m = location.hash.match(/^#peca-(\d+)$/);
  if (!m || pecaAbertaId === m[1]) return;
  if (produtoPorId(m[1])) abrirModal(m[1], null);
}

function limparHashDaPeca() {
  if (/^#peca-\d+$/.test(location.hash)) {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignora */ }
  }
}

/* ---------- FOTO INDISPONÍVEL & TRANSIÇÃO DE IMAGEM ---------- */
function marcarImagemCarregada(img) {
  if (!img || !(img instanceof HTMLImageElement)) return;
  requestAnimationFrame(() => {
    img.classList.add('is-loaded');
    // Foto pronta: o brilho de "carregando" do quadro some
    const quadro = img.closest('.product-img-wrap, .modal-img-wrap');
    if (quadro) quadro.classList.add('foto-pronta');
  });
}

function trocarPorPlaceholder(img) {
  if (img.dataset.erro) return;
  img.dataset.erro = '1';
  img.src = IMG_INDISPONIVEL;
  marcarImagemCarregada(img);
}

function prepararImagens(escopo = document) {
  escopo.querySelectorAll('img[data-foto]').forEach(img => {
    if (img.complete) {
      if (img.naturalWidth === 0) trocarPorPlaceholder(img);
      else marcarImagemCarregada(img);
    } else {
      img.addEventListener('load', () => marcarImagemCarregada(img), { once: true });
      img.addEventListener('error', () => trocarPorPlaceholder(img), { once: true });
    }
  });
}

document.addEventListener('error', e => {
  const img = e.target;
  if (img instanceof HTMLImageElement && img.hasAttribute('data-foto')) trocarPorPlaceholder(img);
}, true);

/* ---------- RENDERIZAÇÃO ---------- */
function renderFiltros() {
  const ativos = products.filter(p => p.ativo !== false);
  const categorias = ['Todas', ...new Set(ativos.map(p => p.category))];

  if (!categorias.includes(activeCategory)) activeCategory = 'Todas';

  filtersContainer.innerHTML = categorias.map(cat => `
    <button type="button" class="filter-chip ${cat === activeCategory ? 'active' : ''}"
            data-category="${escapeHTML(cat)}" aria-pressed="${cat === activeCategory}">
      ${escapeHTML(cat)}
    </button>
  `).join('');
}

// index = posição do card dentro do grupo que está entrando (define o atraso);
// animar = false deixa o card aparecer direto, sem animação
function cardHTML(p, index = 0, animar = true) {
  const id = escapeHTML(p.id);
  const nome = escapeHTML(p.name);
  const precoHTML = p.price
    ? `<p class="product-price">${escapeHTML(p.price)}</p>`
    : `<p class="product-price consult">${TEXTO_SEM_PRECO}</p>`;

  // Cards novos começam escondidos e entram, um por vez, quando aparecem na tela (veja observarCards)
  const classe = animar && 'IntersectionObserver' in window ? 'product aguardando' : 'product';
  const atributoAtraso = '';
  const ehFav = favoritos.includes(p.id);
  const rotuloFav = ehFav ? `Remover ${p.name} dos favoritos` : `Favoritar ${p.name}`;

  return `
    <article class="${classe}"${atributoAtraso}>
      <button type="button" class="fav-btn${ehFav ? ' is-fav' : ''}" data-fav="${id}" aria-pressed="${ehFav}" aria-label="${escapeHTML(rotuloFav)}">${ICONE_CORACAO}</button>
      <button type="button" class="product-img-wrap" data-open-modal="${id}" aria-label="Ver detalhes de ${nome}">
        <img src="${escapeHTML(p.image)}" alt="" width="400" height="300" loading="lazy" decoding="async" data-foto>
      </button>
      <div class="product-info">
        <span class="product-category">${escapeHTML(p.category)}</span>
        <h3><button type="button" class="product-title-btn" data-open-modal="${id}">${nome}</button></h3>
        ${precoHTML}
        <p class="product-tagline">“${escapeHTML(p.tagline)}”</p>
        <p class="product-desc">${escapeHTML(p.desc)}</p>
        <a href="${linkWhatsApp(p)}" target="_blank" rel="noopener noreferrer" class="whatsapp-cta">
          <img src="image/whatsapp.png" alt="" width="22" height="22" class="icon-whatsapp"> <span class="cta-longo">Consultar no WhatsApp</span><span class="cta-curto">Consultar</span>
        </a>
      </div>
    </article>
  `;
}

// animarDesde: só os cards a partir dessa posição entram com animação.
// 0 = todos animam | número = só os novos ("Ver mais") | Infinity = nenhum (busca, "Recolher")
function renderProdutos(animarDesde = 0) {
  const busca = normalizar(searchInput.value.trim());

  const filtrados = products.filter(p => {
    if (p.ativo === false) return false;
    if (mostrarFavoritos) {
      if (!favoritos.includes(p.id)) return false;
    } else if (activeCategory !== 'Todas' && p.category !== activeCategory) {
      return false;
    }
    return normalizar(p.name).includes(busca) || normalizar(p.desc).includes(busca);
  });

  // Peças sem preço ficam sempre por último
  if (ordenacao === 'menor') filtrados.sort((a, b) => (a._valor ?? Infinity) - (b._valor ?? Infinity));
  if (ordenacao === 'maior') filtrados.sort((a, b) => (b._valor ?? -Infinity) - (a._valor ?? -Infinity));

  // Com busca ou na lista de favoritos, mostra tudo; senão respeita a quantidade visível
  const mostrarTudo = busca.length > 0 || mostrarFavoritos;
  const itensParaExibir = mostrarTudo ? filtrados : filtrados.slice(0, quantidadeVisivel);

  const mensagemVazia = mostrarFavoritos && !favoritos.length
    ? 'Você ainda não marcou nenhuma peça. Toque no coração para guardar as suas favoritas.'
    : 'Nenhuma peça encontrada.';

  grid.innerHTML = itensParaExibir.length
    ? itensParaExibir.map((p, idx) => cardHTML(p, idx - animarDesde, idx >= animarDesde)).join('')
    : `<p class="empty-msg">${mensagemVazia}</p>`;

  observarCards();

  // Contador de peças
  const total = filtrados.length;
  if (mostrarFavoritos || total === 0) {
    contador.hidden = true;
  } else {
    contador.hidden = false;
    contador.textContent = itensParaExibir.length < total
      ? `Mostrando ${itensParaExibir.length} de ${total} peças`
      : (total === 1 ? '1 peça' : `${total} peças`);
  }

  prepararImagens(grid);

  // Botões "Ver mais" / "Recolher" (não aparecem durante busca nem na lista de favoritos)
  if (!mostrarTudo && filtrados.length > LIMITE_INICIAL) {
    const restantes = filtrados.length - itensParaExibir.length;
    let botoes = '';

    if (restantes > 0) {
      botoes += `<button type="button" class="btn secondary" data-acao="mais">Ver mais peças (+${Math.min(PASSO_VER_MAIS, restantes)}) ▾</button>`;
    }
    if (itensParaExibir.length > LIMITE_INICIAL) {
      botoes += `<button type="button" class="btn secondary" data-acao="recolher">Recolher peças ▴</button>`;
    }
    loadMoreWrap.innerHTML = botoes;
  } else {
    loadMoreWrap.innerHTML = '';
  }

  atualizarBarraFavoritos();
  atualizarBarraReset();
}

function renderInfoLoja() {
  const rotulos = {
    cidade: 'Atendimento',
    entrega: 'Entrega',
    pagamento: 'Pagamento',
    trocas: 'Trocas e devoluções',
    garantia: 'Garantia'
  };
  document.getElementById('storeInfo').innerHTML = Object.keys(rotulos)
    .filter(chave => INFO_LOJA[chave])
    .map(chave => `
      <div class="info-item">
        <h4>${rotulos[chave]}</h4>
        <p>${escapeHTML(INFO_LOJA[chave])}</p>
      </div>
    `).join('');
}

function configurarContato() {
  const geral = linkWhatsAppGeral();
  document.getElementById('wppGeral').href = geral;
  document.getElementById('wppFloat').href = geral;

  const rodape = document.getElementById('footerWpp');
  rodape.href = geral;
  rodape.textContent = numeroFormatado();
  document.getElementById('wppNumber').textContent = numeroFormatado();
}

/* ---------- SCROLL REVEAL SUAVE ---------- */
function iniciarScrollReveal() {
  // A capa (.hero) fica de fora: ela é a primeira coisa que o visitante vê
  // e não deve sumir e reaparecer quando o JavaScript carrega.
  const secoes = [...document.querySelectorAll('section:not(.hero), .newsletter-banner')];
  if (!secoes.length) return;

  // Com "movimento reduzido" as seções ainda aparecem por fade (o CSS tira o deslocamento)
  if (!('IntersectionObserver' in window)) {
    secoes.forEach(s => s.classList.add('is-visible'));
    return;
  }

  secoes.forEach(s => s.classList.add('reveal-section'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

  secoes.forEach(s => observer.observe(s));

  // Garante visibilidade ao navegar por links de âncora
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return;
      const destino = document.getElementById(id);
      if (destino) {
        const bloco = destino.matches('section, .newsletter-banner')
          ? destino
          : destino.closest('section, .newsletter-banner');
        if (bloco) bloco.classList.add('is-visible');
      }
    });
  });
}

/* ---------- MENU DE FILTROS ---------- */
function setMenuFiltros(aberto) {
  filtersContainer.classList.toggle('active', aberto);
  filterToggle.setAttribute('aria-expanded', String(aberto));
  filterArrow.textContent = aberto ? '▴' : '▾';
}

function setCategory(cat) {
  activeCategory = cat;
  quantidadeVisivel = LIMITE_INICIAL; // Volta ao limite inicial ao trocar de categoria
  mostrarFavoritos = false; // Escolher uma categoria sai da lista de favoritos
  renderFiltros();
  renderProdutos();
  setMenuFiltros(false);
}

/* ---------- MODAL ---------- */
function abrirModal(id, opener) {
  const produto = products.find(p => p.id === id && p.ativo !== false);
  if (!produto) return;

  if (fecharModalTimer) {
    clearTimeout(fecharModalTimer);
    fecharModalTimer = null;
  }

  ultimoFoco = opener || null;
  pecaAbertaId = produto.id;

  delete modalImg.dataset.erro;
  modalImg.classList.remove('is-loaded');
  const quadroFoto = modalImg.closest('.modal-img-wrap');
  if (quadroFoto) quadroFoto.classList.remove('foto-pronta'); // volta o brilho de "carregando"
  modalFav.dataset.fav = produto.id;
  aplicarEstadoFavorito(modalFav, favoritos.includes(produto.id), produto.name);
  modalShare.textContent = TEXTO_COPIAR;
  modalShareMsg.textContent = '';
  modalImg.src = produto.image;
  modalImg.alt = produto.name;
  prepararImagens(modal);

  modalCategory.textContent = produto.category;
  modalTitle.textContent = produto.name;
  modalTagline.textContent = `“${produto.tagline}”`;
  modalPrice.textContent = produto.price || TEXTO_SEM_PRECO;
  modalPrice.classList.toggle('consult', !produto.price);
  modalDesc.textContent = produto.desc;
  modalWhatsapp.href = linkWhatsApp(produto);

  modal.classList.add('active');
  document.body.classList.add('no-scroll');
  modalClose.focus();

  // O endereço passa a apontar para esta peça (dá para copiar e compartilhar)
  try { history.replaceState(null, '', `#peca-${produto.id}`); } catch (e) { /* ignora */ }
}

function fecharModal() {
  modal.classList.remove('active');
  document.body.classList.remove('no-scroll');
  pecaAbertaId = null;
  limparHashDaPeca();

  const focoRetorno = ultimoFoco;
  ultimoFoco = null;

  if (movimentoReduzido()) {
    if (focoRetorno && focoRetorno.isConnected) focoRetorno.focus();
    return;
  }

  if (fecharModalTimer) clearTimeout(fecharModalTimer);
  fecharModalTimer = setTimeout(() => {
    fecharModalTimer = null;
    if (focoRetorno && focoRetorno.isConnected) focoRetorno.focus();
  }, 320);
}

// Mantém o foco do teclado (Tab) dentro da janela enquanto ela está aberta
function prenderFocoNoModal(e) {
  const focaveis = [...modal.querySelectorAll('a[href], button:not([disabled])')];
  if (!focaveis.length) return;

  const primeiro = focaveis[0];
  const ultimo = focaveis[focaveis.length - 1];
  const atual = document.activeElement;

  if (!modal.contains(atual)) {
    e.preventDefault();
    primeiro.focus();
  } else if (e.shiftKey && atual === primeiro) {
    e.preventDefault();
    ultimo.focus();
  } else if (!e.shiftKey && atual === ultimo) {
    e.preventDefault();
    primeiro.focus();
  }
}

/* ---------- EVENTOS ---------- */
// Durante a busca os cards aparecem direto (sem reanimar a cada letra digitada)
searchInput.addEventListener('input', () => renderProdutos(Infinity));

filterToggle.addEventListener('click', () => {
  setMenuOrdenar(false);
  setMenuFiltros(!filtersContainer.classList.contains('active'));
});

filtersContainer.addEventListener('click', e => {
  const chip = e.target.closest('.filter-chip');
  if (chip) setCategory(chip.dataset.category);
});

grid.addEventListener('click', e => {
  const coracao = e.target.closest('[data-fav]');
  if (coracao) {
    alternarFavorito(coracao.dataset.fav);
    return;
  }
  const gatilho = e.target.closest('[data-open-modal]');
  if (gatilho) abrirModal(gatilho.dataset.openModal, gatilho);
});

/* ---------- ORDENAR, PREÇO, FAVORITOS E LINK DA PEÇA ---------- */
sortToggle.addEventListener('click', () => {
  setMenuFiltros(false);
  setMenuOrdenar(!sortMenu.classList.contains('active'));
});

sortMenu.addEventListener('click', e => {
  const opcao = e.target.closest('[data-sort]');
  if (!opcao) return;
  ordenacao = opcao.dataset.sort;
  quantidadeVisivel = LIMITE_INICIAL;
  atualizarMenuOrdenar();
  setMenuOrdenar(false);
  renderProdutos();
});

resetBtn.addEventListener('click', resetarFiltros);

favToggle.addEventListener('click', () => {
  if (mostrarFavoritos) {
    mostrarFavoritos = false;
    quantidadeVisivel = LIMITE_INICIAL;
    renderProdutos();
  } else {
    entrarFavoritos();
  }
});

favFloat.addEventListener('click', entrarFavoritos);

toastAcao.addEventListener('click', () => {
  const acao = toastAcaoFn;
  esconderToast();
  if (acao) acao();
});

favClear.addEventListener('click', () => {
  favoritos = [];
  salvarFavoritos();
  sincronizarBotoesFavorito();
  renderProdutos(Infinity);
});

modalFav.addEventListener('click', () => {
  if (pecaAbertaId) alternarFavorito(pecaAbertaId);
});

let copiarTimer = null;
modalShare.addEventListener('click', async () => {
  if (!pecaAbertaId) return;
  const url = linkDaPeca(pecaAbertaId);
  let copiou = false;
  try {
    await navigator.clipboard.writeText(url);
    copiou = true;
  } catch (e) {
    copiou = copiarTextoAntigo(url);
  }
  modalShare.focus();
  modalShare.textContent = copiou ? 'Link copiado ✓' : 'Não foi possível copiar';
  modalShareMsg.textContent = copiou ? 'Link da peça copiado.' : 'Não foi possível copiar o link.';
  clearTimeout(copiarTimer);
  copiarTimer = setTimeout(() => {
    modalShare.textContent = TEXTO_COPIAR;
    modalShareMsg.textContent = '';
  }, 2200);
});

window.addEventListener('hashchange', abrirPelaHash);

loadMoreWrap.addEventListener('click', e => {
  const botao = e.target.closest('[data-acao]');
  if (!botao) return;

  if (botao.dataset.acao === 'mais') {
    const anterior = quantidadeVisivel;
    quantidadeVisivel += PASSO_VER_MAIS;
    renderProdutos(anterior); // só as peças novas entram animadas
  } else {
    quantidadeVisivel = LIMITE_INICIAL;
    renderProdutos(Infinity);
    const alvo = document.querySelector('.filter-bar');
    if (alvo) alvo.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'start' });
  }
});

modalClose.addEventListener('click', fecharModal);

modal.addEventListener('click', e => {
  if (e.target === modal) fecharModal();
});

document.addEventListener('click', e => {
  if (!filterWrap.contains(e.target)) setMenuFiltros(false);
  if (!sortToggle.parentElement.contains(e.target)) setMenuOrdenar(false);
});

document.addEventListener('keydown', e => {
  const modalAberto = modal.classList.contains('active');

  if (e.key === 'Tab' && modalAberto) {
    prenderFocoNoModal(e);
    return;
  }

  if (e.key !== 'Escape') return;
  if (modalAberto) {
    fecharModal();
  } else {
    setMenuFiltros(false);
    setMenuOrdenar(false);
  }
});

/* ---------- INICIALIZAÇÃO ---------- */
renderFiltros();
renderProdutos();
renderInfoLoja();
configurarContato();
prepararImagens(document);
iniciarScrollReveal();
abrirPelaHash(); // se o endereço for de uma peça (#peca-12), abre a janela dela

const anoEl = document.getElementById('ano');
if (anoEl) anoEl.textContent = new Date().getFullYear();

/* ---------- VOLTAR AO TOPO ---------- */
(function () {
  const botao = document.getElementById('toTop');
  const capa = document.getElementById('inicio');
  if (!botao) return;

  if (capa && 'IntersectionObserver' in window) {
    // Aparece quando a capa sai da tela
    new IntersectionObserver(([entrada]) => {
      botao.classList.toggle('is-visible', !entrada.isIntersecting);
    }).observe(capa);
  } else {
    window.addEventListener('scroll', () => {
      botao.classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });
  }

  botao.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: movimentoReduzido() ? 'auto' : 'smooth' });
  });
})();

/* ---------- PAUSA DA FAIXA DE BENEFÍCIOS ---------- */
(function () {
  const barra = document.querySelector('.benefits-bar');
  const botao = document.getElementById('benefitsToggle');
  if (!barra || !botao) return;

  botao.addEventListener('click', () => {
    const pausado = barra.classList.toggle('is-paused');
    botao.setAttribute('aria-pressed', String(pausado));
    botao.setAttribute('aria-label', pausado ? 'Retomar a faixa de benefícios' : 'Pausar a faixa de benefícios');
  });
})();

/* ---------- MENU DO CELULAR ---------- */
(function () {
  const botao = document.getElementById('menuToggle');
  const menu = document.getElementById('mainNav');
  const btnColecao = document.getElementById('navColecaoBtn');
  const sub = document.getElementById('navSub');
  if (!botao || !menu) return;

  // Lista de categorias montada a partir das peças ativas (categorias novas entram sozinhas)
  function renderSub() {
    const ativas = products.filter(p => p.ativo !== false);
    const categorias = ['Todas', ...new Set(ativas.map(p => p.category))];
    sub.innerHTML = categorias.map(cat => {
      const qtd = cat === 'Todas' ? ativas.length : ativas.filter(p => p.category === cat).length;
      const rotulo = cat === 'Todas' ? 'Ver todas' : cat;
      return `<button type="button" class="nav-sub-item ${cat === activeCategory ? 'active' : ''}" data-cat="${escapeHTML(cat)}">${escapeHTML(rotulo)} <span>${qtd}</span></button>`;
    }).join('');
  }

  function definirSub(aberto) {
    if (!btnColecao || !sub) return;
    if (aberto) renderSub();
    sub.classList.toggle('open', aberto);
    btnColecao.setAttribute('aria-expanded', String(aberto));
  }

  function definir(aberto) {
    menu.classList.toggle('open', aberto);
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    if (!aberto) definirSub(false);
  }

  botao.addEventListener('click', () => definir(!menu.classList.contains('open')));

  if (btnColecao && sub) {
    btnColecao.addEventListener('click', () => definirSub(!sub.classList.contains('open')));

    // Escolher uma categoria: filtra a coleção, fecha o menu e rola até as peças
    sub.addEventListener('click', e => {
      const item = e.target.closest('[data-cat]');
      if (!item) return;
      searchInput.value = '';
      setCategory(item.dataset.cat);
      definir(false);
      const alvo = document.querySelector('.filter-bar');
      if (alvo) {
        const bloco = alvo.closest('section');
        if (bloco) bloco.classList.add('is-visible');
        alvo.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'start' });
      }
    });
  }

  // Fecha ao escolher um link, ao tocar fora ou ao apertar Esc
  menu.addEventListener('click', e => { if (e.target.closest('a')) definir(false); });
  document.addEventListener('click', e => {
    if (!botao.contains(e.target) && !menu.contains(e.target)) definir(false);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') definir(false); });

  // Se a tela crescer (ex.: girar o celular), volta ao menu normal
  window.matchMedia('(min-width: 769px)').addEventListener('change', e => {
    if (e.matches) definir(false);
  });
})();