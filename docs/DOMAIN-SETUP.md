# Configuração de Domínio e Deploy na Vercel

Este guia explica como configurar o domínio `portaltreinamentos.ia.br` na Vercel com HTTPS.

## 🚀 Deploy Gratuito na Vercel

A Vercel oferece hospedagem **gratuita** para projetos Next.js, incluindo:
- ✅ Domínio personalizado
- ✅ SSL/HTTPS automático
- ✅ CDN global
- ✅ API Routes serverless
- ✅ Deploys automáticos via Git

### Limites do Plano Gratuito (Hobby)
- 100GB de bandwidth/mês
- 100GB-horas de serverless functions
- 6000 minutos de build/mês
- Deploy ilimitado

## 📋 Passo a Passo: Adicionar Domínio

### 1. Acesse o Dashboard da Vercel
1. Entre em https://vercel.com
2. Vá para o projeto `ptm-college`
3. Clique em **Settings** > **Domains**

### 2. Adicione o Domínio
1. Digite: `portaltreinamentos.ia.br`
2. Clique em **Add**
3. A Vercel vai mostrar os registros DNS necessários

### 3. Configure o DNS no Registro.br

Acesse o painel do registro.br onde você comprou o domínio e adicione:

#### Opção A: Apontar para Vercel (Recomendado)
| Tipo  | Nome | Valor                          |
|-------|------|--------------------------------|
| A     | @    | 76.76.21.21                    |
| CNAME | www  | cname.vercel-dns.com           |

#### Opção B: Usando Nameservers da Vercel
Configure os nameservers do domínio para:
```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

### 4. Aguarde Propagação
- A propagação de DNS pode levar de 5 minutos a 48 horas
- Geralmente em 10-30 minutos já funciona

### 5. HTTPS Automático
- A Vercel gera automaticamente certificado SSL via Let's Encrypt
- **Não é necessário configurar nada** para HTTPS
- O certificado é renovado automaticamente

## 🔒 Verificar HTTPS

Após configurar, acesse:
- https://portaltreinamentos.ia.br
- https://www.portaltreinamentos.ia.br

Ambos devem funcionar com cadeado verde 🔒

## 🌐 Configurar Redirecionamentos

No arquivo `next.config.ts`, adicione redirecionamentos se necessário:

```typescript
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
```

## 📊 Variáveis de Ambiente

Para produção, configure variáveis no Vercel:
1. Vá em **Settings** > **Environment Variables**
2. Adicione as variáveis necessárias:

```
NEXT_PUBLIC_API_URL=https://portaltreinamentos.ia.br/api
DATABASE_URL=sua_url_do_banco
JWT_SECRET=seu_secret_jwt
```

## 🗄️ Banco de Dados Gratuito

Para persistência de dados, opções gratuitas:

### Vercel Postgres (Recomendado)
- Integrado à Vercel
- 256MB storage gratuito
- Ideal para projetos pequenos

### Supabase
- 500MB storage gratuito
- Inclui autenticação
- PostgreSQL completo

### PlanetScale
- 1GB storage gratuito
- MySQL serverless

### Turso (LibSQL)
- 9GB storage gratuito
- SQLite na edge

## 🔧 Próximos Passos para Produção

1. **Migrar para banco de dados real**
   - Substituir arquivos JSON por queries
   - Usar Prisma ORM (recomendado)

2. **Implementar autenticação JWT**
   - Usar next-auth ou autenticação própria
   - Cookies httpOnly para tokens

3. **Adicionar Analytics**
   - Vercel Analytics (gratuito)
   - Google Analytics

4. **Configurar monitoramento**
   - Vercel Logs
   - Sentry para erros

## 📞 Suporte

- [Documentação Vercel](https://vercel.com/docs)
- [Fórum da Comunidade](https://github.com/vercel/next.js/discussions)
- [Status Vercel](https://www.vercel-status.com/)
