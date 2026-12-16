# Gestão de Passeios — Etapa 1
1. Crie um projeto no Supabase; rode `supabase/migrations/0001_profiles.sql` no SQL Editor.
2. Copie `.env.example` para `.env.local` e preencha URL e anon key.
3. Em Authentication > Users, crie seu usuário; depois no SQL: `update profiles set role='admin' where id='<seu-uuid>';`
4. `npm install && npm run dev`. Deploy: importe o repositório na Vercel e defina as mesmas variáveis.
