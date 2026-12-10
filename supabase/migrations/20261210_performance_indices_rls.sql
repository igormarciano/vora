-- Performance: índices nas colunas usadas em todo filtro (user_id + mês) e nas FKs,
-- e RLS com (select auth.uid()) para o Postgres avaliar o usuário uma vez por
-- consulta em vez de uma vez por linha. Recomendações do Supabase Advisor.
-- Não altera dados. Seguro rodar mais de uma vez.

create index if not exists receitas_user_mes_idx          on public.receitas (user_id, mes_referencia);
create index if not exists gastos_fixos_user_mes_idx      on public.gastos_fixos (user_id, mes_referencia);
create index if not exists gastos_fixos_cartao_idx        on public.gastos_fixos (vinculado_cartao_id);
create index if not exists gastos_variaveis_user_mes_idx  on public.gastos_variaveis (user_id, mes_referencia);
create index if not exists gastos_variaveis_cartao_idx    on public.gastos_variaveis (cartao_id);
create index if not exists cartoes_user_idx               on public.cartoes (user_id);
create index if not exists custom_categories_user_idx     on public.custom_categories (user_id);
create index if not exists investimentos_user_idx         on public.investimentos (user_id);
create index if not exists pendencias_investimento_user_idx on public.pendencias_investimento (user_id);

-- RLS: reescreve as políticas trocando auth.uid() por (select auth.uid()),
-- preservando nome, comando, papéis e o restante da expressão.
do $$
declare p record; q text; w text;
begin
  for p in
    select schemaname, tablename, policyname, cmd, roles, qual, with_check, permissive
    from pg_policies
    where schemaname = 'public'
      and (qual ilike '%auth.uid()%' or with_check ilike '%auth.uid()%')
      and coalesce(qual, '') not ilike '%select auth.uid()%'
      and coalesce(with_check, '') not ilike '%select auth.uid()%'
  loop
    q := replace(p.qual, 'auth.uid()', '(select auth.uid())');
    w := replace(p.with_check, 'auth.uid()', '(select auth.uid())');
    execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
    execute format('create policy %I on %I.%I as %s for %s to %s %s %s',
      p.policyname, p.schemaname, p.tablename,
      p.permissive, p.cmd, array_to_string(p.roles, ', '),
      case when q is not null then 'using (' || q || ')' else '' end,
      case when w is not null then 'with check (' || w || ')' else '' end);
  end loop;
end $$;
