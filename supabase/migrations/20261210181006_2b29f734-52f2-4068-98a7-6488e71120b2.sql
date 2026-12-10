DO $$
DECLARE
  parcela_count integer;
  conta_count integer;
BEGIN
  PERFORM id FROM public.parcelas_contrato WHERE id='d4b35432-dbb8-4611-b5c4-45bdbdc2b4cd' FOR UPDATE;
  PERFORM id FROM public.contas_receber WHERE id='fd9f95b0-ff70-4181-9b6e-3d3c43e68c69' FOR UPDATE;
  UPDATE public.parcelas_contrato p SET valor=29224.80
  WHERE p.id='d4b35432-dbb8-4611-b5c4-45bdbdc2b4cd' AND p.numero_parcela=1 AND p.status='pendente' AND p.valor=39852
  AND EXISTS (SELECT 1 FROM public.contratos c WHERE c.id=p.contrato_id AND c.numero_contrato='CV015989249')
  AND EXISTS (SELECT 1 FROM public.contas_receber cr WHERE cr.id='fd9f95b0-ff70-4181-9b6e-3d3c43e68c69' AND cr.parcela_id=p.id AND cr.status='pendente' AND cr.data_recebimento IS NULL);
  GET DIAGNOSTICS parcela_count = ROW_COUNT;
  IF parcela_count <> 1 THEN RAISE EXCEPTION 'A primeira parcela mudou ou não está pendente; nenhuma alteração aplicada.'; END IF;
  UPDATE public.contas_receber cr SET valor_original=29224.80, valor=round(29224.80::numeric * (1-(coalesce(c.irrf_percentual,0)+coalesce(c.pis_percentual,0)+coalesce(c.cofins_percentual,0)+coalesce(c.csll_percentual,0))/100),2), updated_at=now()
  FROM public.parcelas_contrato p JOIN public.contratos c ON c.id=p.contrato_id
  WHERE cr.id='fd9f95b0-ff70-4181-9b6e-3d3c43e68c69' AND cr.parcela_id=p.id AND p.id='d4b35432-dbb8-4611-b5c4-45bdbdc2b4cd' AND c.numero_contrato='CV015989249' AND cr.status='pendente' AND cr.data_recebimento IS NULL AND cr.valor=37401.10 AND cr.valor_original=39852;
  GET DIAGNOSTICS conta_count = ROW_COUNT;
  IF conta_count <> 1 THEN RAISE EXCEPTION 'O lançamento mudou; nenhuma alteração aplicada.'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.contas_receber WHERE id='fd9f95b0-ff70-4181-9b6e-3d3c43e68c69' AND valor_original=29224.80 AND valor=27427.47) THEN RAISE EXCEPTION 'Valor líquido inesperado; nenhuma alteração aplicada.'; END IF;
END $$;