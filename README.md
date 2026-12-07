# Calcula Brasil — portal de guias

Site estático, sem dependências, publicado como site raiz do GitHub Pages (`lulodbeast656.github.io`).

Ele existe para dois motivos: oferecer guias originais em português e dar conteúdo ao domínio raiz, que é o endereço aceito pelo Google AdSense. Os guias linkam para as ferramentas dos três sites do conjunto:

- Calcula Obra — https://lulodbeast656.github.io/calculo_obra/
- Lucro por Venda — https://lulodbeast656.github.io/lucro-por-venda/
- Monta PC Brasil — https://lulodbeast656.github.io/monta-pc-brasil/

## Como rodar

```powershell
cd D:\tiktok\portal
node build.mjs            # gera dist/
node scripts/testar.mjs   # confere os guias e os links
node scripts/servir.mjs   # abre em http://localhost:4173
```

## Como adicionar um guia

1. Copie `guias/quantidade-de-tinta.mjs` para `guias/meu-guia.mjs`.
2. Preencha `slug`, `titulo`, `resumo`, `categoria`, `corpo` (HTML simples), `links`, `faq`, `aviso` e `fontes`.
3. O corpo precisa ter ao menos 2.500 caracteres e o guia precisa linkar para uma ferramenta de um dos três sites.
4. Rode `node build.mjs` e `node scripts/testar.mjs`.

## Google AdSense

Defina as variáveis do repositório:

| Variável | Valor |
|---|---|
| `SITE_URL` | `https://lulodbeast656.github.io` |
| `SITE_BASE` | vazio, porque é o site raiz |
| `ADSENSE_ID` | `ca-pub-0000000000000000` |
| `ADSENSE_SLOT_TOPO` | número do espaço de anúncio do topo |
| `ADSENSE_SLOT_FIM` | número do espaço de anúncio do fim |

Com `ADSENSE_ID` definido, o build gera o `ads.txt` na raiz e adiciona a meta de verificação e o script do AdSense. Sem ele, nada disso é renderizado.

## Licença

Proprietária: todos os direitos reservados. Veja `LICENSE`.
