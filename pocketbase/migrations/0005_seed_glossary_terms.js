migrate(
  (app) => {
    const stagesCol = app.findCollectionByNameOrId('stages')
    const termsCol = app.findCollectionByNameOrId('terms')

    const stagesData = [
      { name: 'Estudos e Topografia', slug: 'estudos-e-topografia', order: 1, icon_name: 'map' },
      { name: 'Geotecnia', slug: 'geotecnia', order: 2, icon_name: 'mountain' },
      { name: 'Infraestrutura', slug: 'infraestrutura', order: 3, icon_name: 'arrow-down-to-line' },
      { name: 'Superestrutura', slug: 'superestrutura', order: 4, icon_name: 'building-2' },
      {
        name: 'Vedações e Acabamentos',
        slug: 'vedacoes-e-acabamentos',
        order: 5,
        icon_name: 'paint-roller',
      },
    ]

    const stageIdMap = {}

    for (const s of stagesData) {
      let stageRecord
      try {
        stageRecord = app.findFirstRecordByData('stages', 'slug', s.slug)
      } catch (_) {
        stageRecord = new Record(stagesCol)
        stageRecord.set('name', s.name)
        stageRecord.set('slug', s.slug)
        stageRecord.set('order', s.order)
        stageRecord.set('icon_name', s.icon_name)
        app.save(stageRecord)
      }
      stageIdMap[s.name] = stageRecord.id
    }

    const termsData = [
      [
        'Aba corrida',
        'Elemento arquitetônico contínuo ao longo da fachada, com função estética ou de proteção.',
        'Substantivo',
        'Vedações e Acabamentos',
      ],
      ['Abaular', 'Dar forma curva a uma superfície.', 'Verbo', 'Vedações e Acabamentos'],
      [
        'Abertura',
        'Vão executado em elementos construtivos.',
        'Substantivo',
        'Vedações e Acabamentos',
      ],
      [
        'Abertura de valas',
        'Escavação para implantação de fundações ou redes.',
        'Verbo',
        'Infraestrutura',
      ],
      ['Abóbada', 'Estrutura curva que trabalha à compressão.', 'Substantivo', 'Superestrutura'],
      ['Abrasão', 'Desgaste superficial por atrito.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Abraçadeira', 'Elemento de fixação de peças.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Abrigo', 'Espaço de proteção contra intempéries.', 'Substantivo', 'Estudos e Topografia'],
      ['Acesso', 'Meio de entrada ou saída de ambientes.', 'Substantivo', 'Estudos e Topografia'],
      [
        'ACM',
        'Material composto de alumínio usado em fachadas.',
        'Substantivo',
        'Vedações e Acabamentos',
      ],
      [
        'Acabamento',
        'Etapa final de revestimento e proteção.',
        'Substantivo',
        'Vedações e Acabamentos',
      ],
      ['Acessão', 'Incorporação de bem a outro.', 'Substantivo', 'Estudos e Topografia'],
      [
        'Acessório',
        'Elemento secundário agregado ao principal.',
        'Substantivo',
        'Vedações e Acabamentos',
      ],
      ['Acetinado', 'Acabamento com brilho suave.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Aço-carbono', 'Liga metálica de ferro e carbono.', 'Substantivo', 'Superestrutura'],
      ['Aço inoxidável', 'Liga resistente à corrosão.', 'Substantivo', 'Superestrutura'],
      ['Acústica', 'Estudo do comportamento do som.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Adução', 'Transporte de água até o consumo.', 'Substantivo', 'Infraestrutura'],
      ['Aduela', 'Elemento de acabamento de vãos.', 'Substantivo', 'Vedações e Acabamentos'],
      [
        'Adesivo plástico',
        'Cola para conexões hidráulicas.',
        'Substantivo',
        'Vedações e Acabamentos',
      ],
      ['Adobo (Adobe)', 'Bloco de terra crua.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Adsorção', 'Aderência de partículas à superfície.', 'Substantivo', 'Geotecnia'],
      [
        'Afastamento (Recuo)',
        'Distância da construção ao limite do terreno.',
        'Substantivo',
        'Estudos e Topografia',
      ],
      ['Aglomerado', 'Painel de madeira prensada.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Agregado', 'Material granular do concreto.', 'Substantivo', 'Superestrutura'],
      ['Água do telhado', 'Plano inclinado da cobertura.', 'Substantivo', 'Vedações e Acabamentos'],
      [
        'Água de percolação',
        'Água que atravessa o solo sem pressão significativa.',
        'Substantivo',
        'Geotecnia',
      ],
      ['Água sob pressão', 'Água com pressão hidrostática relevante.', 'Substantivo', 'Geotecnia'],
      ['Aguarrás', 'Solvente de tintas.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Alambrado', 'Cerca metálica.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Alavanca', 'Ferramenta metálica de apoio.', 'Substantivo', 'Superestrutura'],
      [
        'Alavancagem',
        'Uso de recursos para ampliação de retorno.',
        'Substantivo',
        'Estudos e Topografia',
      ],
      ['Alçapão', 'Abertura com tampa em piso ou forro.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Alicerce', 'Elemento de fundação superficial.', 'Substantivo', 'Infraestrutura'],
      ['Alisar', 'Acabamento em portas e janelas.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Almoxarife', 'Responsável por materiais da obra.', 'Substantivo', 'Estudos e Topografia'],
      ['Alpendre', 'Cobertura de entrada.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Alvenaria', 'Sistema de blocos com argamassa.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Alvenaria estrutural', 'Alvenaria que suporta cargas.', 'Substantivo', 'Superestrutura'],
      ['Amarração', 'Ligação entre elementos estruturais.', 'Substantivo', 'Superestrutura'],
      ['Amostra', 'Conjunto representativo de dados.', 'Substantivo', 'Geotecnia'],
      ['Ancoragem', 'Fixação de elementos estruturais.', 'Substantivo', 'Superestrutura'],
      ['Andaime', 'Estrutura provisória de acesso.', 'Substantivo', 'Superestrutura'],
      ['Anomalia', 'Irregularidade construtiva.', 'Substantivo', 'Estudos e Topografia'],
      ['Aprumar', 'Ajustar verticalidade.', 'Verbo', 'Estudos e Topografia'],
      ['Arandela', 'Luminária de parede.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Área construída', 'Área total da edificação.', 'Substantivo', 'Estudos e Topografia'],
      ['Argamassa', 'Mistura de cimento, areia e água.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Armadura', 'Aço no concreto armado.', 'Substantivo', 'Superestrutura'],
      ['Arrasamento', 'Corte da cabeça de estacas.', 'Substantivo', 'Infraestrutura'],
      ['As-built', 'Projeto conforme executado.', 'Substantivo', 'Estudos e Topografia'],
      ['Assentar', 'Fixar elementos com argamassa.', 'Verbo', 'Vedações e Acabamentos'],
      ['Aterro', 'Material para nivelamento do terreno.', 'Substantivo', 'Infraestrutura'],
      ['Bacalhau', 'Complemento de madeira em aduelas.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Baguete', 'Perfil de fixação de vidro.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Balancim', 'Plataforma suspensa.', 'Substantivo', 'Superestrutura'],
      ['Balanço', 'Parte projetada sem apoio inferior.', 'Substantivo', 'Superestrutura'],
      ['Balcão', 'Elemento em projeção com guarda-corpo.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Baldrame', 'Viga de fundação.', 'Substantivo', 'Infraestrutura'],
      ['Barbacã', 'Dreno em contenções.', 'Substantivo', 'Infraestrutura'],
      ['Barrote', 'Elemento estrutural de madeira.', 'Substantivo', 'Superestrutura'],
      ['Bate-estacas', 'Equipamento de cravação.', 'Substantivo', 'Infraestrutura'],
      ['BDI', 'Benefícios e despesas indiretas.', 'Substantivo', 'Estudos e Topografia'],
      ['Beiral', 'Prolongamento do telhado.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Bem', 'Elemento com valor econômico.', 'Substantivo', 'Estudos e Topografia'],
      [
        'Bem de referência',
        'Base comparativa em avaliação.',
        'Substantivo',
        'Estudos e Topografia',
      ],
      ['Benefício fiscal', 'Incentivo tributário.', 'Substantivo', 'Estudos e Topografia'],
      ['Benfeitoria', 'Melhoria incorporada ao bem.', 'Substantivo', 'Estudos e Topografia'],
      ['Betão (Concreto)', 'Mistura de cimento, areia e brita.', 'Substantivo', 'Superestrutura'],
      ['Betão armado', 'Concreto com aço.', 'Substantivo', 'Superestrutura'],
      ['Betoneira', 'Misturador de concreto.', 'Substantivo', 'Superestrutura'],
      ['Biela', 'Elemento comprimido.', 'Substantivo', 'Superestrutura'],
      ['Bloco cerâmico', 'Elemento de alvenaria.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Brita', 'Agregado graúdo.', 'Substantivo', 'Superestrutura'],
      ['Buzinote', 'Conduto de águas pluviais.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Cal apagada', 'Hidróxido de cálcio.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Cal virgem', 'Óxido de cálcio.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Carote', 'Corpo de prova.', 'Substantivo', 'Superestrutura'],
      ['Caroteadora', 'Equipamento de extração.', 'Substantivo', 'Superestrutura'],
      ['Casca', 'Estrutura delgada.', 'Substantivo', 'Superestrutura'],
      ['Chapa', 'Elemento plano estrutural.', 'Substantivo', 'Superestrutura'],
      ['Cimento', 'Aglomerante hidráulico.', 'Substantivo', 'Superestrutura'],
      ['Clínquer', 'Produto base do cimento.', 'Substantivo', 'Superestrutura'],
      ['Cobertura', 'Parte superior da edificação.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Coesão', 'Ligação entre partículas.', 'Substantivo', 'Geotecnia'],
      ['Compressão', 'Esforço de redução.', 'Substantivo', 'Superestrutura'],
      ['Concreto', 'Material estrutural.', 'Substantivo', 'Superestrutura'],
      ['Concreto armado', 'Concreto com armadura.', 'Substantivo', 'Superestrutura'],
      ['Consistência', 'Trabalhabilidade da mistura.', 'Substantivo', 'Superestrutura'],
      ['Contraforte', 'Elemento contra empuxo.', 'Substantivo', 'Superestrutura'],
      ['Cota de arrasamento', 'Nível de corte da estaca.', 'Substantivo', 'Infraestrutura'],
      ['Cunhal', 'Encontro de paredes.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Cunha', 'Elemento de ajuste.', 'Substantivo', 'Superestrutura'],
      ['Cura', 'Processo de endurecimento do concreto.', 'Substantivo', 'Superestrutura'],
      ['Carga', 'Força atuante.', 'Substantivo', 'Superestrutura'],
      ['Capacidade de carga', 'Limite resistente.', 'Substantivo', 'Superestrutura'],
      ['Capilaridade', 'Ascensão de água.', 'Substantivo', 'Geotecnia'],
      ['Cisalhamento', 'Esforço de deslizamento.', 'Substantivo', 'Superestrutura'],
      ['Compactação', 'Densificação do solo.', 'Substantivo', 'Geotecnia'],
      ['Contenção', 'Estrutura de estabilização.', 'Substantivo', 'Infraestrutura'],
      ['Corrosão', 'Deterioração química.', 'Substantivo', 'Superestrutura'],
      ['Demão', 'Camada de aplicação.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Desmonte a fogo', 'Uso de explosivos.', 'Substantivo', 'Infraestrutura'],
      ['Desmonte a frio', 'Fragmentação mecânica.', 'Substantivo', 'Infraestrutura'],
      ['Desforma', 'Retirada de formas.', 'Substantivo', 'Superestrutura'],
      ['Deslocamento', 'Movimento estrutural.', 'Substantivo', 'Superestrutura'],
      ['Desnível', 'Diferença de altura.', 'Substantivo', 'Estudos e Topografia'],
      ['Desempenho', 'Comportamento em uso.', 'Substantivo', 'Superestrutura'],
      ['Densidade', 'Massa por volume.', 'Substantivo', 'Superestrutura'],
      ['Drenagem', 'Escoamento de água.', 'Substantivo', 'Infraestrutura'],
      ['Dreno', 'Elemento de captação de água.', 'Substantivo', 'Infraestrutura'],
      ['Duto', 'Canal de instalações.', 'Substantivo', 'Infraestrutura'],
      ['Durabilidade', 'Resistência ao tempo.', 'Substantivo', 'Superestrutura'],
      ['Eixo', 'Linha de referência.', 'Substantivo', 'Estudos e Topografia'],
      ['Empuxo', 'Pressão do solo.', 'Substantivo', 'Geotecnia'],
      [
        'Encunhamento',
        'Ajuste entre alvenaria e estrutura.',
        'Substantivo',
        'Vedações e Acabamentos',
      ],
      ['Engaste', 'Apoio rígido.', 'Substantivo', 'Superestrutura'],
      ['Ensaio', 'Teste técnico.', 'Substantivo', 'Geotecnia'],
      ['SPT', 'Ensaio de penetração.', 'Substantivo', 'Geotecnia'],
      ['Escavação', 'Remoção de solo.', 'Verbo', 'Infraestrutura'],
      ['Escoramento', 'Suporte provisório.', 'Substantivo', 'Superestrutura'],
      ['Esforço', 'Solicitação interna.', 'Substantivo', 'Superestrutura'],
      ['Estaca', 'Fundação profunda.', 'Substantivo', 'Infraestrutura'],
      ['Estabilidade', 'Equilíbrio estrutural.', 'Substantivo', 'Superestrutura'],
      ['Estanqueidade', 'Vedação contra água.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Estrutura', 'Sistema resistente.', 'Substantivo', 'Superestrutura'],
      ['Exsudação', 'Subida de água no concreto.', 'Substantivo', 'Superestrutura'],
      ['Fator de segurança', 'Margem de segurança.', 'Substantivo', 'Superestrutura'],
      ['Fissura', 'Abertura superficial.', 'Substantivo', 'Superestrutura'],
      ['Flexão', 'Curvatura estrutural.', 'Substantivo', 'Superestrutura'],
      ['Fluência', 'Deformação ao longo do tempo.', 'Substantivo', 'Superestrutura'],
      ['Forma', 'Molde do concreto.', 'Substantivo', 'Superestrutura'],
      ['Fundação', 'Transmissão de carga ao solo.', 'Substantivo', 'Infraestrutura'],
      ['Furo de sondagem', 'Investigação do solo.', 'Substantivo', 'Geotecnia'],
      ['Gabarito', 'Marcação da obra.', 'Substantivo', 'Estudos e Topografia'],
      ['Gaiola', 'Armadura montada.', 'Substantivo', 'Superestrutura'],
      ['Galeria', 'Canal subterrâneo.', 'Substantivo', 'Infraestrutura'],
      ['Geotecnia', 'Estudo dos solos.', 'Substantivo', 'Geotecnia'],
      ['Geotêxtil', 'Material sintético permeável.', 'Substantivo', 'Geotecnia'],
      ['Graute', 'Material de preenchimento.', 'Substantivo', 'Superestrutura'],
      ['Granulometria', 'Distribuição de partículas.', 'Substantivo', 'Geotecnia'],
      ['Hélice contínua', 'Estaca por trado.', 'Substantivo', 'Infraestrutura'],
      ['Hidrostática', 'Pressão de fluido.', 'Substantivo', 'Infraestrutura'],
      ['Higroscopicidade', 'Absorção de umidade.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Homogeneidade', 'Uniformidade do material.', 'Substantivo', 'Superestrutura'],
      ['Impermeabilização', 'Bloqueio de água.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Impermeabilidade', 'Resistência à água.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Infiltração', 'Entrada de água.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Inércia', 'Resistência à deformação.', 'Substantivo', 'Superestrutura'],
      ['Instabilidade', 'Perda de equilíbrio.', 'Substantivo', 'Superestrutura'],
      ['Instrumentação geotécnica', 'Monitoramento do solo.', 'Substantivo', 'Geotecnia'],
      ['Junta', 'Interface entre elementos.', 'Substantivo', 'Superestrutura'],
      ['Junta de dilatação', 'Absorção de movimentação.', 'Substantivo', 'Superestrutura'],
      ['k (reação do solo)', 'Rigidez do solo.', 'Substantivo', 'Geotecnia'],
      ['kPa', 'Unidade de pressão.', 'Substantivo', 'Estudos e Topografia'],
      ['Laje', 'Elemento estrutural plano.', 'Substantivo', 'Superestrutura'],
      ['Lastro', 'Camada de apoio.', 'Substantivo', 'Infraestrutura'],
      ['Lençol freático', 'Nível de água no solo.', 'Substantivo', 'Geotecnia'],
      ['Ligação', 'Conexão estrutural.', 'Substantivo', 'Superestrutura'],
      ['Lixiviação', 'Remoção por água.', 'Substantivo', 'Superestrutura'],
      ['Lote', 'Parcela de terreno.', 'Substantivo', 'Estudos e Topografia'],
      ['Maciço', 'Volume de solo.', 'Substantivo', 'Geotecnia'],
      ['Manta impermeabilizante', 'Barreira contra água.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Mecânica dos solos', 'Comportamento do solo.', 'Substantivo', 'Geotecnia'],
      ['Memória de cálculo', 'Registro técnico.', 'Substantivo', 'Estudos e Topografia'],
      ['Módulo de elasticidade', 'Rigidez do material.', 'Substantivo', 'Superestrutura'],
      ['Momento fletor', 'Esforço de curvatura.', 'Substantivo', 'Superestrutura'],
      ['Muro de arrimo', 'Contenção de solo.', 'Substantivo', 'Infraestrutura'],
      ['Nível', 'Referência altimétrica.', 'Substantivo', 'Estudos e Topografia'],
      ['Nível d’água', 'Altura da água no solo.', 'Substantivo', 'Geotecnia'],
      ['Norma técnica', 'Regras de execução.', 'Substantivo', 'Estudos e Topografia'],
      ['Obra', 'Execução de construção.', 'Substantivo', 'Estudos e Topografia'],
      ['Obra provisória', 'Estrutura temporária.', 'Substantivo', 'Estudos e Topografia'],
      ['Orçamento', 'Estimativa de custo.', 'Substantivo', 'Estudos e Topografia'],
      ['Oxidação', 'Reação química degradante.', 'Substantivo', 'Superestrutura'],
      ['Paramento', 'Face da estrutura.', 'Substantivo', 'Superestrutura'],
      ['Patologia', 'Estudo de falhas.', 'Substantivo', 'Superestrutura'],
      ['Percolação', 'Fluxo em meio poroso.', 'Substantivo', 'Geotecnia'],
      ['Perícia', 'Análise técnica especializada.', 'Substantivo', 'Estudos e Topografia'],
      ['Permeabilidade', 'Passagem de água.', 'Substantivo', 'Geotecnia'],
      ['Pilar', 'Elemento vertical.', 'Substantivo', 'Superestrutura'],
      ['Plano de ruptura', 'Superfície de falha.', 'Substantivo', 'Geotecnia'],
      ['Pressão hidrostática', 'Pressão da água.', 'Substantivo', 'Infraestrutura'],
      ['Projeto estrutural', 'Dimensionamento da estrutura.', 'Substantivo', 'Superestrutura'],
      ['Prumo', 'Verticalidade.', 'Substantivo', 'Estudos e Topografia'],
      ['Quadro de cargas', 'Organização de cargas.', 'Substantivo', 'Superestrutura'],
      ['Radier', 'Fundação em placa.', 'Substantivo', 'Infraestrutura'],
      ['Recalque', 'Afundamento da estrutura.', 'Substantivo', 'Superestrutura'],
      ['Recalque diferencial', 'Afundamento desigual.', 'Substantivo', 'Superestrutura'],
      ['Reforço estrutural', 'Aumento de resistência.', 'Substantivo', 'Superestrutura'],
      ['Rigidez', 'Resistência à deformação.', 'Substantivo', 'Superestrutura'],
      ['Ruptura', 'Falha estrutural.', 'Substantivo', 'Superestrutura'],
      ['Sapata', 'Fundação superficial.', 'Substantivo', 'Infraestrutura'],
      ['Segregação', 'Separação de materiais.', 'Substantivo', 'Superestrutura'],
      ['Solo', 'Material natural do terreno.', 'Substantivo', 'Geotecnia'],
      ['Sondagem', 'Investigação do solo.', 'Substantivo', 'Geotecnia'],
      ['Subleito', 'Base de pavimento.', 'Substantivo', 'Infraestrutura'],
      ['Talude', 'Plano inclinado de solo.', 'Substantivo', 'Geotecnia'],
      ['Tensão', 'Força por área.', 'Substantivo', 'Superestrutura'],
      ['Terraplenagem', 'Ajuste do terreno.', 'Substantivo', 'Infraestrutura'],
      ['Tirante', 'Elemento tracionado.', 'Substantivo', 'Superestrutura'],
      ['Tração', 'Esforço de alongamento.', 'Substantivo', 'Superestrutura'],
      ['Trinca', 'Abertura maior.', 'Substantivo', 'Superestrutura'],
      ['Tubulão', 'Fundação profunda.', 'Substantivo', 'Infraestrutura'],
      ['Umidade', 'Presença de água.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Umidade ascendente', 'Subida por capilaridade.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Vão', 'Espaço entre apoios.', 'Substantivo', 'Superestrutura'],
      ['Viga', 'Elemento horizontal.', 'Substantivo', 'Superestrutura'],
      ['Vibração', 'Oscilação estrutural.', 'Substantivo', 'Superestrutura'],
      ['Vinculação', 'Tipo de apoio.', 'Substantivo', 'Superestrutura'],
      ['Waterproofing', 'Impermeabilização.', 'Substantivo', 'Vedações e Acabamentos'],
      ['Xisto', 'Rocha metamórfica.', 'Substantivo', 'Geotecnia'],
    ]

    for (const row of termsData) {
      const term = row[0]
      const def = row[1]
      let type = row[2]
      if (type === 'Substant') type = 'Substantivo'
      const stageName = row[3]

      const stageId = stageIdMap[stageName]

      try {
        app.findFirstRecordByData('terms', 'term', term)
      } catch (_) {
        const termRecord = new Record(termsCol)
        termRecord.set('term', term)
        termRecord.set('definition', def)
        termRecord.set('type', type)
        if (stageId) {
          termRecord.set('stage_id', stageId)
        }
        app.save(termRecord)
      }
    }
  },
  (app) => {
    // Down migration left intentionally empty to avoid unrecoverable data loss
    // of user-added custom terms in production.
  },
)
