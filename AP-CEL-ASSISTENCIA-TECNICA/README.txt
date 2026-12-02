# AP CEL — ASSISTÊNCIA TÉCNICA

Site em HTML + CSS + JavaScript, com visual preto/verde baseado na identidade da AP Cel.

## Estrutura

- `index.html` → página principal
- `css/style.css` → todo o visual, responsividade e animações
- `js/script.js` → menu mobile, animações e formulário para WhatsApp
- `assets/img/logo-apcel.jpg` → imagem enviada pelo cliente
- `assets/img/servicos/` → imagens dos serviços
- `assets/video/` → coloque o vídeo real da assistência aqui

## IMPORTANTE — WhatsApp

Abra:

`js/script.js`

Procure:

`const WHATSAPP_NUMBER = "5585999999999";`

Troque pelo número real do WhatsApp da assistência, usando:

55 + DDD + número

Exemplo:
`5585998765432`

Não coloque espaços, `+`, parênteses ou hífens.

## Como colocar as fotos reais

Substitua os arquivos dentro de:

`assets/img/servicos/`

Você pode trocar os SVGs pelas fotos reais e, se quiser manter os mesmos nomes, basta salvar as novas imagens com os mesmos nomes.

## Como colocar o vídeo

Coloque o vídeo real nesta pasta:

`assets/video/`

com o nome:

`video-apcel.mp4`

O player já está preparado no site.

## Como editar textos

Tudo que aparece no site está no `index.html`.

## Como testar

Abra a pasta no VS Code e use o Live Server para visualizar.

O site foi preparado para:
- computador
- notebook
- tablet
- celular

Também possui menu mobile, animações de entrada, rolagem suave e formulário que abre o WhatsApp.

## Observação

O visual foi criado como uma inspiração de estrutura para um site moderno de assistência técnica. Não é uma cópia do site de referência.
