export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      centros_custo: {
        Row: {
          codigo: string
          created_at: string
          descricao: string
          id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          codigo: string
          created_at?: string
          descricao: string
          id?: string
          status?: string
          updated_at?: string
        }
        Update: {
          codigo?: string
          created_at?: string
          descricao?: string
          id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      clientes: {
        Row: {
          bairro: string | null
          cep: string | null
          cidade: string | null
          cnpj_cpf: string | null
          complemento: string | null
          created_at: string
          email: string[] | null
          endereco: string | null
          id: string
          nome_fantasia: string | null
          numero: string | null
          razao_social: string
          status: Database["public"]["Enums"]["status_geral"]
          telefone: string | null
          tipo_pessoa: Database["public"]["Enums"]["pessoa_tipo"]
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf?: string | null
          complemento?: string | null
          created_at?: string
          email?: string[] | null
          endereco?: string | null
          id?: string
          nome_fantasia?: string | null
          numero?: string | null
          razao_social: string
          status?: Database["public"]["Enums"]["status_geral"]
          telefone?: string | null
          tipo_pessoa: Database["public"]["Enums"]["pessoa_tipo"]
          uf?: string | null
          updated_at?: string
        }
        Update: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf?: string | null
          complemento?: string | null
          created_at?: string
          email?: string[] | null
          endereco?: string | null
          id?: string
          nome_fantasia?: string | null
          numero?: string | null
          razao_social?: string
          status?: Database["public"]["Enums"]["status_geral"]
          telefone?: string | null
          tipo_pessoa?: Database["public"]["Enums"]["pessoa_tipo"]
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      comissao_extraordinaria: {
        Row: {
          ano_referencia: number
          created_at: string
          created_by: string | null
          descricao: string
          id: string
          mes_referencia: number
          updated_at: string
          valor: number
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          ano_referencia: number
          created_at?: string
          created_by?: string | null
          descricao: string
          id?: string
          mes_referencia: number
          updated_at?: string
          valor?: number
          vendedor_id: string
        }
        Update: {
          ano_referencia?: number
          created_at?: string
          created_by?: string | null
          descricao?: string
          id?: string
          mes_referencia?: number
          updated_at?: string
          valor?: number
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comissao_extraordinaria_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      comissao_meta_batida: {
        Row: {
          conta_receber_id: string
          created_at: string
          created_by: string | null
          id: string
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          conta_receber_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          vendedor_id: string
        }
        Update: {
          conta_receber_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comissao_meta_batida_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      comissao_percentual_override: {
        Row: {
          conta_receber_id: string
          created_at: string
          created_by: string | null
          id: string
          percentual_comissao: number
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          conta_receber_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          percentual_comissao?: number
          vendedor_id: string
        }
        Update: {
          conta_receber_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          percentual_comissao?: number
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comissao_percentual_override_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      conferencias_nf: {
        Row: {
          cnpj_tomador_pdf: string | null
          conferido_por: string
          conta_receber_id: string
          created_at: string
          documento_sha256: string
          evidencia: string | null
          id: string
          link_nf: string
          motivo: string | null
          numero_nf_pdf: string | null
          status: string
          updated_at: string
          valor_bruto_pdf: number | null
        }
        ComputedFields: never
        Insert: {
          cnpj_tomador_pdf?: string | null
          conferido_por: string
          conta_receber_id: string
          created_at?: string
          documento_sha256: string
          evidencia?: string | null
          id?: string
          link_nf: string
          motivo?: string | null
          numero_nf_pdf?: string | null
          status: string
          updated_at?: string
          valor_bruto_pdf?: number | null
        }
        Update: {
          cnpj_tomador_pdf?: string | null
          conferido_por?: string
          conta_receber_id?: string
          created_at?: string
          documento_sha256?: string
          evidencia?: string | null
          id?: string
          link_nf?: string
          motivo?: string | null
          numero_nf_pdf?: string | null
          status?: string
          updated_at?: string
          valor_bruto_pdf?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "conferencias_nf_conta_receber_id_fkey"
            columns: ["conta_receber_id"]
            isOneToOne: true
            referencedRelation: "contas_receber"
            referencedColumns: ["id"]
          },
        ]
      }
      contador_documentos: {
        Row: {
          ano_referencia: number
          conta_bancaria_id: string | null
          created_at: string
          descricao: string | null
          id: string
          mes_referencia: number
          nome_arquivo: string
          storage_path: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          ano_referencia: number
          conta_bancaria_id?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          mes_referencia: number
          nome_arquivo: string
          storage_path: string
          uploaded_by: string
        }
        Update: {
          ano_referencia?: number
          conta_bancaria_id?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          mes_referencia?: number
          nome_arquivo?: string
          storage_path?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "contador_documentos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
        ]
      }
      contas_bancarias: {
        Row: {
          agencia: string | null
          banco: string
          chave_pix: string | null
          conta: string | null
          created_at: string
          data_inicio: string
          descricao: string
          id: string
          saldo_atual: number
          saldo_inicial: number
          status: Database["public"]["Enums"]["status_geral"]
          tipo_conta: Database["public"]["Enums"]["conta_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agencia?: string | null
          banco: string
          chave_pix?: string | null
          conta?: string | null
          created_at?: string
          data_inicio: string
          descricao: string
          id?: string
          saldo_atual?: number
          saldo_inicial?: number
          status?: Database["public"]["Enums"]["status_geral"]
          tipo_conta: Database["public"]["Enums"]["conta_tipo"]
          updated_at?: string
        }
        Update: {
          agencia?: string | null
          banco?: string
          chave_pix?: string | null
          conta?: string | null
          created_at?: string
          data_inicio?: string
          descricao?: string
          id?: string
          saldo_atual?: number
          saldo_inicial?: number
          status?: Database["public"]["Enums"]["status_geral"]
          tipo_conta?: Database["public"]["Enums"]["conta_tipo"]
          updated_at?: string
        }
        Relationships: []
      }
      contas_pagar: {
        Row: {
          centro_custo: string | null
          conta_bancaria_id: string | null
          created_at: string | null
          data_competencia: string
          data_pagamento: string | null
          data_vencimento: string
          data_vencimento_original: string | null
          desconto: number | null
          descricao: string
          fornecedor_id: string
          id: string
          juros: number | null
          link_boleto: string | null
          link_nf: string | null
          multa: number | null
          observacoes: string | null
          parcela_id: string | null
          plano_conta_id: string | null
          servico_id: string | null
          status: string | null
          updated_at: string | null
          valor: number
          valor_original: number | null
        }
        ComputedFields: never
        Insert: {
          centro_custo?: string | null
          conta_bancaria_id?: string | null
          created_at?: string | null
          data_competencia: string
          data_pagamento?: string | null
          data_vencimento: string
          data_vencimento_original?: string | null
          desconto?: number | null
          descricao: string
          fornecedor_id: string
          id?: string
          juros?: number | null
          link_boleto?: string | null
          link_nf?: string | null
          multa?: number | null
          observacoes?: string | null
          parcela_id?: string | null
          plano_conta_id?: string | null
          servico_id?: string | null
          status?: string | null
          updated_at?: string | null
          valor: number
          valor_original?: number | null
        }
        Update: {
          centro_custo?: string | null
          conta_bancaria_id?: string | null
          created_at?: string | null
          data_competencia?: string
          data_pagamento?: string | null
          data_vencimento?: string
          data_vencimento_original?: string | null
          desconto?: number | null
          descricao?: string
          fornecedor_id?: string
          id?: string
          juros?: number | null
          link_boleto?: string | null
          link_nf?: string | null
          multa?: number | null
          observacoes?: string | null
          parcela_id?: string | null
          plano_conta_id?: string | null
          servico_id?: string | null
          status?: string | null
          updated_at?: string | null
          valor?: number
          valor_original?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "contas_pagar_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_pagar_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_pagar_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas_contrato"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_pagar_plano_conta_id_fkey"
            columns: ["plano_conta_id"]
            isOneToOne: false
            referencedRelation: "plano_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_pagar_servico_id_fkey"
            columns: ["servico_id"]
            isOneToOne: false
            referencedRelation: "servicos"
            referencedColumns: ["id"]
          },
        ]
      }
      contas_receber: {
        Row: {
          centro_custo: string | null
          cliente_id: string
          conta_bancaria_id: string | null
          created_at: string | null
          data_competencia: string
          data_recebimento: string | null
          data_vencimento: string
          data_vencimento_original: string | null
          desconto: number | null
          descricao: string
          id: string
          juros: number | null
          link_boleto: string | null
          link_nf: string | null
          multa: number | null
          numero_nf: string | null
          observacoes: string | null
          parcela_id: string | null
          plano_conta_id: string | null
          servico_id: string | null
          split_afiliado: number | null
          status: string | null
          updated_at: string | null
          valor: number
          valor_original: number | null
        }
        ComputedFields: never
        Insert: {
          centro_custo?: string | null
          cliente_id: string
          conta_bancaria_id?: string | null
          created_at?: string | null
          data_competencia: string
          data_recebimento?: string | null
          data_vencimento: string
          data_vencimento_original?: string | null
          desconto?: number | null
          descricao: string
          id?: string
          juros?: number | null
          link_boleto?: string | null
          link_nf?: string | null
          multa?: number | null
          numero_nf?: string | null
          observacoes?: string | null
          parcela_id?: string | null
          plano_conta_id?: string | null
          servico_id?: string | null
          split_afiliado?: number | null
          status?: string | null
          updated_at?: string | null
          valor: number
          valor_original?: number | null
        }
        Update: {
          centro_custo?: string | null
          cliente_id?: string
          conta_bancaria_id?: string | null
          created_at?: string | null
          data_competencia?: string
          data_recebimento?: string | null
          data_vencimento?: string
          data_vencimento_original?: string | null
          desconto?: number | null
          descricao?: string
          id?: string
          juros?: number | null
          link_boleto?: string | null
          link_nf?: string | null
          multa?: number | null
          numero_nf?: string | null
          observacoes?: string | null
          parcela_id?: string | null
          plano_conta_id?: string | null
          servico_id?: string | null
          split_afiliado?: number | null
          status?: string | null
          updated_at?: string | null
          valor?: number
          valor_original?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "contas_receber_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_receber_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_receber_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas_contrato"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_receber_plano_conta_id_fkey"
            columns: ["plano_conta_id"]
            isOneToOne: false
            referencedRelation: "plano_contas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_receber_servico_id_fkey"
            columns: ["servico_id"]
            isOneToOne: false
            referencedRelation: "servicos"
            referencedColumns: ["id"]
          },
        ]
      }
      contratos: {
        Row: {
          ajuste_ipca: boolean | null
          aviso_previo_dias: number | null
          centro_custo: string | null
          cliente_id: string | null
          cliente_internacional: boolean
          cofins_percentual: number | null
          conta_bancaria_id: string
          created_at: string | null
          csll_percentual: number | null
          data_fim: string | null
          data_inicio: string
          data_reativacao: string | null
          desconto_percentual: number | null
          desconto_tipo: string | null
          desconto_valor: number | null
          descricao_servico: string | null
          fornecedor_id: string | null
          id: string
          importancia_cliente_fornecedor:
            | Database["public"]["Enums"]["importancia_nivel"]
            | null
          irrf_percentual: number | null
          is_beneficio_funcionario: boolean | null
          is_folha_funcionario: boolean | null
          link_contrato: string | null
          link_planilha_rateio: string | null
          numero_contrato: string
          observacoes_faturamento: string | null
          parceiro_id: string | null
          percentual_investimento_midia: number | null
          periodo_recorrencia: string | null
          pis_cofins_percentual: number | null
          pis_percentual: number | null
          plano_contas_id: string
          quantidade: number
          recorrente: boolean | null
          renovacao_automatica: boolean | null
          servicos: Json | null
          status: string | null
          tipo_contrato: string
          tipo_pagamento: string
          updated_at: string | null
          valor_bruto: number | null
          valor_total: number
          valor_unitario: number
          vendedor_responsavel: string | null
        }
        ComputedFields: never
        Insert: {
          ajuste_ipca?: boolean | null
          aviso_previo_dias?: number | null
          centro_custo?: string | null
          cliente_id?: string | null
          cliente_internacional?: boolean
          cofins_percentual?: number | null
          conta_bancaria_id: string
          created_at?: string | null
          csll_percentual?: number | null
          data_fim?: string | null
          data_inicio: string
          data_reativacao?: string | null
          desconto_percentual?: number | null
          desconto_tipo?: string | null
          desconto_valor?: number | null
          descricao_servico?: string | null
          fornecedor_id?: string | null
          id?: string
          importancia_cliente_fornecedor?:
            | Database["public"]["Enums"]["importancia_nivel"]
            | null
          irrf_percentual?: number | null
          is_beneficio_funcionario?: boolean | null
          is_folha_funcionario?: boolean | null
          link_contrato?: string | null
          link_planilha_rateio?: string | null
          numero_contrato: string
          observacoes_faturamento?: string | null
          parceiro_id?: string | null
          percentual_investimento_midia?: number | null
          periodo_recorrencia?: string | null
          pis_cofins_percentual?: number | null
          pis_percentual?: number | null
          plano_contas_id: string
          quantidade?: number
          recorrente?: boolean | null
          renovacao_automatica?: boolean | null
          servicos?: Json | null
          status?: string | null
          tipo_contrato: string
          tipo_pagamento: string
          updated_at?: string | null
          valor_bruto?: number | null
          valor_total: number
          valor_unitario: number
          vendedor_responsavel?: string | null
        }
        Update: {
          ajuste_ipca?: boolean | null
          aviso_previo_dias?: number | null
          centro_custo?: string | null
          cliente_id?: string | null
          cliente_internacional?: boolean
          cofins_percentual?: number | null
          conta_bancaria_id?: string
          created_at?: string | null
          csll_percentual?: number | null
          data_fim?: string | null
          data_inicio?: string
          data_reativacao?: string | null
          desconto_percentual?: number | null
          desconto_tipo?: string | null
          desconto_valor?: number | null
          descricao_servico?: string | null
          fornecedor_id?: string | null
          id?: string
          importancia_cliente_fornecedor?:
            | Database["public"]["Enums"]["importancia_nivel"]
            | null
          irrf_percentual?: number | null
          is_beneficio_funcionario?: boolean | null
          is_folha_funcionario?: boolean | null
          link_contrato?: string | null
          link_planilha_rateio?: string | null
          numero_contrato?: string
          observacoes_faturamento?: string | null
          parceiro_id?: string | null
          percentual_investimento_midia?: number | null
          periodo_recorrencia?: string | null
          pis_cofins_percentual?: number | null
          pis_percentual?: number | null
          plano_contas_id?: string
          quantidade?: number
          recorrente?: boolean | null
          renovacao_automatica?: boolean | null
          servicos?: Json | null
          status?: string | null
          tipo_contrato?: string
          tipo_pagamento?: string
          updated_at?: string | null
          valor_bruto?: number | null
          valor_total?: number
          valor_unitario?: number
          vendedor_responsavel?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contratos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_plano_contas_id_fkey"
            columns: ["plano_contas_id"]
            isOneToOne: false
            referencedRelation: "plano_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      contratos_centros_custo: {
        Row: {
          centro_custo_id: string
          contrato_id: string
          created_at: string
          id: string
          percentual: number
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          centro_custo_id: string
          contrato_id: string
          created_at?: string
          id?: string
          percentual?: number
          updated_at?: string
          valor?: number
        }
        Update: {
          centro_custo_id?: string
          contrato_id?: string
          created_at?: string
          id?: string
          percentual?: number
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "contratos_centros_custo_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contratos_centros_custo_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      controle_beneficios: {
        Row: {
          ano_referencia: number
          conta_pagar_id: string | null
          contrato_id: string | null
          created_at: string
          created_by: string | null
          data_vencimento_sugerida: string | null
          descricao: string | null
          fornecedor_id: string
          id: string
          mes_referencia: number
          observacoes: string | null
          parcela_id: string | null
          status: string
          tipo_beneficio: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ano_referencia: number
          conta_pagar_id?: string | null
          contrato_id?: string | null
          created_at?: string
          created_by?: string | null
          data_vencimento_sugerida?: string | null
          descricao?: string | null
          fornecedor_id: string
          id?: string
          mes_referencia: number
          observacoes?: string | null
          parcela_id?: string | null
          status?: string
          tipo_beneficio?: string
          updated_at?: string
          valor?: number
        }
        Update: {
          ano_referencia?: number
          conta_pagar_id?: string | null
          contrato_id?: string | null
          created_at?: string
          created_by?: string | null
          data_vencimento_sugerida?: string | null
          descricao?: string | null
          fornecedor_id?: string
          id?: string
          mes_referencia?: number
          observacoes?: string | null
          parcela_id?: string | null
          status?: string
          tipo_beneficio?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "controle_beneficios_conta_pagar_id_fkey"
            columns: ["conta_pagar_id"]
            isOneToOne: false
            referencedRelation: "contas_pagar"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "controle_beneficios_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "controle_beneficios_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "controle_beneficios_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas_contrato"
            referencedColumns: ["id"]
          },
        ]
      }
      email_logs: {
        Row: {
          cliente_id: string
          conta_receber_id: string | null
          created_at: string | null
          email_destino: string
          erro: string | null
          id: string
          status: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          conta_receber_id?: string | null
          created_at?: string | null
          email_destino: string
          erro?: string | null
          id?: string
          status?: string
          tipo?: string
        }
        Update: {
          cliente_id?: string
          conta_receber_id?: string | null
          created_at?: string | null
          email_destino?: string
          erro?: string | null
          id?: string
          status?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_logs_conta_receber_id_fkey"
            columns: ["conta_receber_id"]
            isOneToOne: false
            referencedRelation: "contas_receber"
            referencedColumns: ["id"]
          },
        ]
      }
      extrato_transacoes: {
        Row: {
          conta_pagar_id: string | null
          conta_receber_id: string | null
          created_at: string
          data_movimento: string
          descricao: string | null
          extrato_importado_id: string
          fitid: string | null
          id: string
          status: string
          tipo: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          conta_pagar_id?: string | null
          conta_receber_id?: string | null
          created_at?: string
          data_movimento: string
          descricao?: string | null
          extrato_importado_id: string
          fitid?: string | null
          id?: string
          status?: string
          tipo: string
          valor: number
        }
        Update: {
          conta_pagar_id?: string | null
          conta_receber_id?: string | null
          created_at?: string
          data_movimento?: string
          descricao?: string | null
          extrato_importado_id?: string
          fitid?: string | null
          id?: string
          status?: string
          tipo?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "extrato_transacoes_extrato_importado_id_fkey"
            columns: ["extrato_importado_id"]
            isOneToOne: false
            referencedRelation: "extratos_importados"
            referencedColumns: ["id"]
          },
        ]
      }
      extratos_importados: {
        Row: {
          conta_bancaria_id: string
          created_at: string
          created_by: string | null
          data_fim: string | null
          data_inicio: string | null
          id: string
          nome_arquivo: string
          total_conciliadas: number
          total_transacoes: number
        }
        ComputedFields: never
        Insert: {
          conta_bancaria_id: string
          created_at?: string
          created_by?: string | null
          data_fim?: string | null
          data_inicio?: string | null
          id?: string
          nome_arquivo: string
          total_conciliadas?: number
          total_transacoes?: number
        }
        Update: {
          conta_bancaria_id?: string
          created_at?: string
          created_by?: string | null
          data_fim?: string | null
          data_inicio?: string | null
          id?: string
          nome_arquivo?: string
          total_conciliadas?: number
          total_transacoes?: number
        }
        Relationships: []
      }
      ferramentas_licencas_centros_custo: {
        Row: {
          centro_custo_id: string
          created_at: string
          id: string
          licenca_id: string
          percentual: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          centro_custo_id: string
          created_at?: string
          id?: string
          licenca_id: string
          percentual?: number
          updated_at?: string
        }
        Update: {
          centro_custo_id?: string
          created_at?: string
          id?: string
          licenca_id?: string
          percentual?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ferramentas_licencas_centros_custo_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ferramentas_licencas_centros_custo_licenca_id_fkey"
            columns: ["licenca_id"]
            isOneToOne: false
            referencedRelation: "ferramentas_software_licencas"
            referencedColumns: ["id"]
          },
        ]
      }
      ferramentas_licencas_pagamentos: {
        Row: {
          ano_referencia: number
          created_at: string
          created_by: string | null
          data_pagamento: string
          ferramenta_id: string
          id: string
          mes_referencia: number
        }
        ComputedFields: never
        Insert: {
          ano_referencia: number
          created_at?: string
          created_by?: string | null
          data_pagamento?: string
          ferramenta_id: string
          id?: string
          mes_referencia: number
        }
        Update: {
          ano_referencia?: number
          created_at?: string
          created_by?: string | null
          data_pagamento?: string
          ferramenta_id?: string
          id?: string
          mes_referencia?: number
        }
        Relationships: [
          {
            foreignKeyName: "ferramentas_licencas_pagamentos_ferramenta_id_fkey"
            columns: ["ferramenta_id"]
            isOneToOne: false
            referencedRelation: "ferramentas_software"
            referencedColumns: ["id"]
          },
        ]
      }
      ferramentas_software: {
        Row: {
          centro_custo_id: string | null
          created_at: string
          descricao: string | null
          dia_vencimento: number
          id: string
          moeda: string
          nome: string
          recorrente: boolean
          status: string
          updated_at: string
          valor_mensal: number
        }
        ComputedFields: never
        Insert: {
          centro_custo_id?: string | null
          created_at?: string
          descricao?: string | null
          dia_vencimento?: number
          id?: string
          moeda?: string
          nome: string
          recorrente?: boolean
          status?: string
          updated_at?: string
          valor_mensal?: number
        }
        Update: {
          centro_custo_id?: string | null
          created_at?: string
          descricao?: string | null
          dia_vencimento?: number
          id?: string
          moeda?: string
          nome?: string
          recorrente?: boolean
          status?: string
          updated_at?: string
          valor_mensal?: number
        }
        Relationships: [
          {
            foreignKeyName: "ferramentas_software_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
        ]
      }
      ferramentas_software_licencas: {
        Row: {
          created_at: string
          descricao_usuario: string | null
          ferramenta_id: string
          fornecedor_id: string
          id: string
          moeda: string
          status: string
          updated_at: string
          valor_licenca: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao_usuario?: string | null
          ferramenta_id: string
          fornecedor_id: string
          id?: string
          moeda?: string
          status?: string
          updated_at?: string
          valor_licenca?: number
        }
        Update: {
          created_at?: string
          descricao_usuario?: string | null
          ferramenta_id?: string
          fornecedor_id?: string
          id?: string
          moeda?: string
          status?: string
          updated_at?: string
          valor_licenca?: number
        }
        Relationships: [
          {
            foreignKeyName: "ferramentas_software_licencas_ferramenta_id_fkey"
            columns: ["ferramenta_id"]
            isOneToOne: false
            referencedRelation: "ferramentas_software"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ferramentas_software_licencas_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      folha_pagamento: {
        Row: {
          ano_referencia: number
          cofins_percentual: number
          cofins_valor: number
          conta_pagar_id: string | null
          contrato_id: string | null
          created_at: string
          created_by: string | null
          csll_percentual: number
          csll_valor: number
          fgts_percentual: number
          fgts_valor: number
          fornecedor_id: string
          holerite_url: string | null
          id: string
          inss_percentual: number
          inss_valor: number
          irrf_percentual: number
          irrf_pj_percentual: number
          irrf_pj_valor: number
          irrf_valor: number
          iss_percentual: number
          iss_valor: number
          mes_referencia: number
          observacoes: string | null
          outros_descontos: number
          outros_proventos: number
          parcela_id: string | null
          pis_percentual: number
          pis_valor: number
          salario_base: number
          solicitacao_rh_id: string | null
          status: string
          tipo_vinculo: string
          updated_at: string
          vale_transporte_desconto: number
          valor_liquido: number
        }
        ComputedFields: never
        Insert: {
          ano_referencia: number
          cofins_percentual?: number
          cofins_valor?: number
          conta_pagar_id?: string | null
          contrato_id?: string | null
          created_at?: string
          created_by?: string | null
          csll_percentual?: number
          csll_valor?: number
          fgts_percentual?: number
          fgts_valor?: number
          fornecedor_id: string
          holerite_url?: string | null
          id?: string
          inss_percentual?: number
          inss_valor?: number
          irrf_percentual?: number
          irrf_pj_percentual?: number
          irrf_pj_valor?: number
          irrf_valor?: number
          iss_percentual?: number
          iss_valor?: number
          mes_referencia: number
          observacoes?: string | null
          outros_descontos?: number
          outros_proventos?: number
          parcela_id?: string | null
          pis_percentual?: number
          pis_valor?: number
          salario_base?: number
          solicitacao_rh_id?: string | null
          status?: string
          tipo_vinculo?: string
          updated_at?: string
          vale_transporte_desconto?: number
          valor_liquido?: number
        }
        Update: {
          ano_referencia?: number
          cofins_percentual?: number
          cofins_valor?: number
          conta_pagar_id?: string | null
          contrato_id?: string | null
          created_at?: string
          created_by?: string | null
          csll_percentual?: number
          csll_valor?: number
          fgts_percentual?: number
          fgts_valor?: number
          fornecedor_id?: string
          holerite_url?: string | null
          id?: string
          inss_percentual?: number
          inss_valor?: number
          irrf_percentual?: number
          irrf_pj_percentual?: number
          irrf_pj_valor?: number
          irrf_valor?: number
          iss_percentual?: number
          iss_valor?: number
          mes_referencia?: number
          observacoes?: string | null
          outros_descontos?: number
          outros_proventos?: number
          parcela_id?: string | null
          pis_percentual?: number
          pis_valor?: number
          salario_base?: number
          solicitacao_rh_id?: string | null
          status?: string
          tipo_vinculo?: string
          updated_at?: string
          vale_transporte_desconto?: number
          valor_liquido?: number
        }
        Relationships: [
          {
            foreignKeyName: "folha_pagamento_conta_pagar_id_fkey"
            columns: ["conta_pagar_id"]
            isOneToOne: false
            referencedRelation: "contas_pagar"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "folha_pagamento_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "folha_pagamento_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "folha_pagamento_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas_contrato"
            referencedColumns: ["id"]
          },
        ]
      }
      fornecedores: {
        Row: {
          agencia: string | null
          bairro: string | null
          banco_codigo: string | null
          banco_nome: string | null
          cep: string | null
          chave_pix: string | null
          cidade: string | null
          cnpj_cpf: string
          complemento: string | null
          conta: string | null
          created_at: string
          email: string[] | null
          endereco: string | null
          id: string
          nome_fantasia: string | null
          numero: string | null
          razao_social: string
          status: Database["public"]["Enums"]["status_geral"]
          telefone: string | null
          tipo_conta_bancaria: string | null
          tipo_pessoa: Database["public"]["Enums"]["pessoa_tipo"]
          tipo_transferencia: string | null
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agencia?: string | null
          bairro?: string | null
          banco_codigo?: string | null
          banco_nome?: string | null
          cep?: string | null
          chave_pix?: string | null
          cidade?: string | null
          cnpj_cpf: string
          complemento?: string | null
          conta?: string | null
          created_at?: string
          email?: string[] | null
          endereco?: string | null
          id?: string
          nome_fantasia?: string | null
          numero?: string | null
          razao_social: string
          status?: Database["public"]["Enums"]["status_geral"]
          telefone?: string | null
          tipo_conta_bancaria?: string | null
          tipo_pessoa: Database["public"]["Enums"]["pessoa_tipo"]
          tipo_transferencia?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          agencia?: string | null
          bairro?: string | null
          banco_codigo?: string | null
          banco_nome?: string | null
          cep?: string | null
          chave_pix?: string | null
          cidade?: string | null
          cnpj_cpf?: string
          complemento?: string | null
          conta?: string | null
          created_at?: string
          email?: string[] | null
          endereco?: string | null
          id?: string
          nome_fantasia?: string | null
          numero?: string | null
          razao_social?: string
          status?: Database["public"]["Enums"]["status_geral"]
          telefone?: string | null
          tipo_conta_bancaria?: string | null
          tipo_pessoa?: Database["public"]["Enums"]["pessoa_tipo"]
          tipo_transferencia?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      grupos_area: {
        Row: {
          created_at: string
          id: string
          lider_user_id: string | null
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lider_user_id?: string | null
          nome: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          lider_user_id?: string | null
          nome?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "grupos_area_lider_user_id_fkey"
            columns: ["lider_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      hierarchy_requests: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          id: string
          requested_role: Database["public"]["Enums"]["app_role"]
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          id?: string
          requested_role: Database["public"]["Enums"]["app_role"]
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          id?: string
          requested_role?: Database["public"]["Enums"]["app_role"]
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hierarchy_requests_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hierarchy_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      historico_baixas: {
        Row: {
          conta_bancaria_id: string | null
          created_at: string
          created_by: string | null
          data_baixa: string
          id: string
          lancamento_id: string
          lancamento_residual_id: string | null
          observacao: string | null
          tipo_lancamento: string
          valor_baixa: number
          valor_restante: number
        }
        ComputedFields: never
        Insert: {
          conta_bancaria_id?: string | null
          created_at?: string
          created_by?: string | null
          data_baixa: string
          id?: string
          lancamento_id: string
          lancamento_residual_id?: string | null
          observacao?: string | null
          tipo_lancamento: string
          valor_baixa: number
          valor_restante: number
        }
        Update: {
          conta_bancaria_id?: string | null
          created_at?: string
          created_by?: string | null
          data_baixa?: string
          id?: string
          lancamento_id?: string
          lancamento_residual_id?: string | null
          observacao?: string | null
          tipo_lancamento?: string
          valor_baixa?: number
          valor_restante?: number
        }
        Relationships: [
          {
            foreignKeyName: "historico_baixas_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
        ]
      }
      lancamentos_centros_custo: {
        Row: {
          centro_custo_id: string
          conta_pagar_id: string | null
          conta_receber_id: string | null
          created_at: string
          id: string
          percentual: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          centro_custo_id: string
          conta_pagar_id?: string | null
          conta_receber_id?: string | null
          created_at?: string
          id?: string
          percentual?: number
          updated_at?: string
        }
        Update: {
          centro_custo_id?: string
          conta_pagar_id?: string | null
          conta_receber_id?: string | null
          created_at?: string
          id?: string
          percentual?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lancamentos_centros_custo_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lancamentos_centros_custo_conta_pagar_id_fkey"
            columns: ["conta_pagar_id"]
            isOneToOne: false
            referencedRelation: "contas_pagar"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lancamentos_centros_custo_conta_receber_id_fkey"
            columns: ["conta_receber_id"]
            isOneToOne: false
            referencedRelation: "contas_receber"
            referencedColumns: ["id"]
          },
        ]
      }
      movimentacoes: {
        Row: {
          centro_custo: string | null
          conciliado: boolean
          conta_bancaria_id: string
          conta_pagar_id: string | null
          conta_receber_id: string | null
          created_at: string
          data_movimento: string
          descricao: string
          id: string
          observacoes: string | null
          plano_conta_id: string | null
          tipo: Database["public"]["Enums"]["tipo_movimentacao"]
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          centro_custo?: string | null
          conciliado?: boolean
          conta_bancaria_id: string
          conta_pagar_id?: string | null
          conta_receber_id?: string | null
          created_at?: string
          data_movimento: string
          descricao: string
          id?: string
          observacoes?: string | null
          plano_conta_id?: string | null
          tipo: Database["public"]["Enums"]["tipo_movimentacao"]
          updated_at?: string
          valor: number
        }
        Update: {
          centro_custo?: string | null
          conciliado?: boolean
          conta_bancaria_id?: string
          conta_pagar_id?: string | null
          conta_receber_id?: string | null
          created_at?: string
          data_movimento?: string
          descricao?: string
          id?: string
          observacoes?: string | null
          plano_conta_id?: string | null
          tipo?: Database["public"]["Enums"]["tipo_movimentacao"]
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "movimentacoes_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movimentacoes_plano_conta_id_fkey"
            columns: ["plano_conta_id"]
            isOneToOne: false
            referencedRelation: "plano_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      notificacoes: {
        Row: {
          created_at: string
          id: string
          lida: boolean
          mensagem: string
          referencia_id: string | null
          referencia_tipo: string | null
          tipo: string
          titulo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lida?: boolean
          mensagem: string
          referencia_id?: string | null
          referencia_tipo?: string | null
          tipo?: string
          titulo: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          lida?: boolean
          mensagem?: string
          referencia_id?: string | null
          referencia_tipo?: string | null
          tipo?: string
          titulo?: string
          user_id?: string
        }
        Relationships: []
      }
      parcelas_contrato: {
        Row: {
          conta_bancaria_id: string | null
          contrato_id: string | null
          created_at: string | null
          data_vencimento: string
          id: string
          numero_parcela: number
          status: string | null
          tipo: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          conta_bancaria_id?: string | null
          contrato_id?: string | null
          created_at?: string | null
          data_vencimento: string
          id?: string
          numero_parcela: number
          status?: string | null
          tipo: string
          valor: number
        }
        Update: {
          conta_bancaria_id?: string | null
          contrato_id?: string | null
          created_at?: string | null
          data_vencimento?: string
          id?: string
          numero_parcela?: number
          status?: string | null
          tipo?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "parcelas_contrato_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parcelas_contrato_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contratos"
            referencedColumns: ["id"]
          },
        ]
      }
      plano_contas: {
        Row: {
          codigo: string
          created_at: string
          descricao: string
          id: string
          nivel: number
          parent_id: string | null
          status: Database["public"]["Enums"]["status_geral"]
          tipo: Database["public"]["Enums"]["tipo_movimentacao"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          codigo: string
          created_at?: string
          descricao: string
          id?: string
          nivel?: number
          parent_id?: string | null
          status?: Database["public"]["Enums"]["status_geral"]
          tipo: Database["public"]["Enums"]["tipo_movimentacao"]
          updated_at?: string
        }
        Update: {
          codigo?: string
          created_at?: string
          descricao?: string
          id?: string
          nivel?: number
          parent_id?: string | null
          status?: Database["public"]["Enums"]["status_geral"]
          tipo?: Database["public"]["Enums"]["tipo_movimentacao"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plano_contas_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "plano_contas"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          cargo: string | null
          contato: string | null
          created_at: string | null
          email: string | null
          fornecedor_id: string | null
          grupo_id: string | null
          id: string
          is_lider_area: boolean
          lidera_grupo_id: string | null
          nome: string | null
          regime_contrato:
            | Database["public"]["Enums"]["regime_contrato_enum"]
            | null
          updated_at: string | null
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          contato?: string | null
          created_at?: string | null
          email?: string | null
          fornecedor_id?: string | null
          grupo_id?: string | null
          id: string
          is_lider_area?: boolean
          lidera_grupo_id?: string | null
          nome?: string | null
          regime_contrato?:
            | Database["public"]["Enums"]["regime_contrato_enum"]
            | null
          updated_at?: string | null
          vendedor_id?: string | null
        }
        Update: {
          cargo?: string | null
          contato?: string | null
          created_at?: string | null
          email?: string | null
          fornecedor_id?: string | null
          grupo_id?: string | null
          id?: string
          is_lider_area?: boolean
          lidera_grupo_id?: string | null
          nome?: string | null
          regime_contrato?:
            | Database["public"]["Enums"]["regime_contrato_enum"]
            | null
          updated_at?: string | null
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos_area"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      servicos: {
        Row: {
          centro_custo: string | null
          codigo: string
          created_at: string
          id: string
          nome: string
          status: Database["public"]["Enums"]["status_geral"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          centro_custo?: string | null
          codigo: string
          created_at?: string
          id?: string
          nome: string
          status?: Database["public"]["Enums"]["status_geral"]
          updated_at?: string
        }
        Update: {
          centro_custo?: string | null
          codigo?: string
          created_at?: string
          id?: string
          nome?: string
          status?: Database["public"]["Enums"]["status_geral"]
          updated_at?: string
        }
        Relationships: []
      }
      solicitacoes_ajuste_financeiro: {
        Row: {
          aprovador_id: string | null
          centro_custo: string | null
          conta_bancaria_id: string | null
          created_at: string | null
          data_resposta: string | null
          data_solicitacao: string
          data_vencimento_atual: string
          data_vencimento_solicitada: string
          desconto_atual: number | null
          desconto_solicitado: number | null
          id: string
          juros_atual: number | null
          juros_solicitado: number | null
          lancamento_id: string
          motivo_rejeicao: string | null
          motivo_solicitacao: string | null
          multa_atual: number | null
          multa_solicitada: number | null
          plano_conta_id: string | null
          solicitante_id: string
          status: string
          tipo_lancamento: string
          updated_at: string | null
          valor_original: number | null
        }
        ComputedFields: never
        Insert: {
          aprovador_id?: string | null
          centro_custo?: string | null
          conta_bancaria_id?: string | null
          created_at?: string | null
          data_resposta?: string | null
          data_solicitacao?: string
          data_vencimento_atual: string
          data_vencimento_solicitada: string
          desconto_atual?: number | null
          desconto_solicitado?: number | null
          id?: string
          juros_atual?: number | null
          juros_solicitado?: number | null
          lancamento_id: string
          motivo_rejeicao?: string | null
          motivo_solicitacao?: string | null
          multa_atual?: number | null
          multa_solicitada?: number | null
          plano_conta_id?: string | null
          solicitante_id: string
          status?: string
          tipo_lancamento: string
          updated_at?: string | null
          valor_original?: number | null
        }
        Update: {
          aprovador_id?: string | null
          centro_custo?: string | null
          conta_bancaria_id?: string | null
          created_at?: string | null
          data_resposta?: string | null
          data_solicitacao?: string
          data_vencimento_atual?: string
          data_vencimento_solicitada?: string
          desconto_atual?: number | null
          desconto_solicitado?: number | null
          id?: string
          juros_atual?: number | null
          juros_solicitado?: number | null
          lancamento_id?: string
          motivo_rejeicao?: string | null
          motivo_solicitacao?: string | null
          multa_atual?: number | null
          multa_solicitada?: number | null
          plano_conta_id?: string | null
          solicitante_id?: string
          status?: string
          tipo_lancamento?: string
          updated_at?: string | null
          valor_original?: number | null
        }
        Relationships: []
      }
      solicitacoes_aprovacao_rh: {
        Row: {
          ano_referencia: number
          aprovador_financeiro_id: string | null
          aprovador_rh_id: string | null
          created_at: string
          data_aprovacao_financeiro: string | null
          data_aprovacao_rh: string | null
          descricao: string | null
          detalhes: Json | null
          id: string
          mes_referencia: number
          motivo_rejeicao: string | null
          solicitante_id: string
          status: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ano_referencia: number
          aprovador_financeiro_id?: string | null
          aprovador_rh_id?: string | null
          created_at?: string
          data_aprovacao_financeiro?: string | null
          data_aprovacao_rh?: string | null
          descricao?: string | null
          detalhes?: Json | null
          id?: string
          mes_referencia: number
          motivo_rejeicao?: string | null
          solicitante_id: string
          status?: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          ano_referencia?: number
          aprovador_financeiro_id?: string | null
          aprovador_rh_id?: string | null
          created_at?: string
          data_aprovacao_financeiro?: string | null
          data_aprovacao_rh?: string | null
          descricao?: string | null
          detalhes?: Json | null
          id?: string
          mes_referencia?: number
          motivo_rejeicao?: string | null
          solicitante_id?: string
          status?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      solicitacoes_comissao: {
        Row: {
          ano_referencia: number
          aprovador_id: string | null
          conta_pagar_gerada: boolean | null
          created_at: string
          data_aprovacao: string | null
          id: string
          mes_referencia: number
          motivo_rejeicao: string | null
          percentual_comissao: number
          solicitante_id: string
          status: string
          updated_at: string
          valor_comissao: number
          valor_total_vendas: number
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          ano_referencia: number
          aprovador_id?: string | null
          conta_pagar_gerada?: boolean | null
          created_at?: string
          data_aprovacao?: string | null
          id?: string
          mes_referencia: number
          motivo_rejeicao?: string | null
          percentual_comissao?: number
          solicitante_id: string
          status?: string
          updated_at?: string
          valor_comissao?: number
          valor_total_vendas?: number
          vendedor_id: string
        }
        Update: {
          ano_referencia?: number
          aprovador_id?: string | null
          conta_pagar_gerada?: boolean | null
          created_at?: string
          data_aprovacao?: string | null
          id?: string
          mes_referencia?: number
          motivo_rejeicao?: string | null
          percentual_comissao?: number
          solicitante_id?: string
          status?: string
          updated_at?: string
          valor_comissao?: number
          valor_total_vendas?: number
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "solicitacoes_comissao_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      solicitacoes_prestador: {
        Row: {
          ano_referencia: number | null
          aprovador_financeiro_id: string | null
          aprovador_lider_id: string | null
          aprovador_rh_analista_id: string | null
          aprovador_rh_gerente_id: string | null
          aprovador_rh_id: string | null
          arquivo_path: string
          comprovante_pagamento_path: string | null
          conta_bancaria_id: string | null
          conta_pagar_id: string | null
          created_at: string
          data_aprovacao_financeiro: string | null
          data_aprovacao_lider: string | null
          data_aprovacao_rh: string | null
          data_aprovacao_rh_analista: string | null
          data_aprovacao_rh_gerente: string | null
          data_emissao_nf: string | null
          data_vencimento_pagamento: string | null
          descricao: string | null
          folha_pagamento_id: string | null
          fornecedor_id: string
          id: string
          mes_referencia: number | null
          motivo_rejeicao_financeiro: string | null
          motivo_rejeicao_lider: string | null
          motivo_rejeicao_rh: string | null
          motivo_rejeicao_rh_analista: string | null
          motivo_rejeicao_rh_gerente: string | null
          numero_nf: string | null
          parcela_id: string | null
          solicitante_id: string
          status: string
          tipo: string
          updated_at: string
          valor: number
          xml_path: string | null
        }
        ComputedFields: never
        Insert: {
          ano_referencia?: number | null
          aprovador_financeiro_id?: string | null
          aprovador_lider_id?: string | null
          aprovador_rh_analista_id?: string | null
          aprovador_rh_gerente_id?: string | null
          aprovador_rh_id?: string | null
          arquivo_path: string
          comprovante_pagamento_path?: string | null
          conta_bancaria_id?: string | null
          conta_pagar_id?: string | null
          created_at?: string
          data_aprovacao_financeiro?: string | null
          data_aprovacao_lider?: string | null
          data_aprovacao_rh?: string | null
          data_aprovacao_rh_analista?: string | null
          data_aprovacao_rh_gerente?: string | null
          data_emissao_nf?: string | null
          data_vencimento_pagamento?: string | null
          descricao?: string | null
          folha_pagamento_id?: string | null
          fornecedor_id: string
          id?: string
          mes_referencia?: number | null
          motivo_rejeicao_financeiro?: string | null
          motivo_rejeicao_lider?: string | null
          motivo_rejeicao_rh?: string | null
          motivo_rejeicao_rh_analista?: string | null
          motivo_rejeicao_rh_gerente?: string | null
          numero_nf?: string | null
          parcela_id?: string | null
          solicitante_id: string
          status?: string
          tipo: string
          updated_at?: string
          valor?: number
          xml_path?: string | null
        }
        Update: {
          ano_referencia?: number | null
          aprovador_financeiro_id?: string | null
          aprovador_lider_id?: string | null
          aprovador_rh_analista_id?: string | null
          aprovador_rh_gerente_id?: string | null
          aprovador_rh_id?: string | null
          arquivo_path?: string
          comprovante_pagamento_path?: string | null
          conta_bancaria_id?: string | null
          conta_pagar_id?: string | null
          created_at?: string
          data_aprovacao_financeiro?: string | null
          data_aprovacao_lider?: string | null
          data_aprovacao_rh?: string | null
          data_aprovacao_rh_analista?: string | null
          data_aprovacao_rh_gerente?: string | null
          data_emissao_nf?: string | null
          data_vencimento_pagamento?: string | null
          descricao?: string | null
          folha_pagamento_id?: string | null
          fornecedor_id?: string
          id?: string
          mes_referencia?: number | null
          motivo_rejeicao_financeiro?: string | null
          motivo_rejeicao_lider?: string | null
          motivo_rejeicao_rh?: string | null
          motivo_rejeicao_rh_analista?: string | null
          motivo_rejeicao_rh_gerente?: string | null
          numero_nf?: string | null
          parcela_id?: string | null
          solicitante_id?: string
          status?: string
          tipo?: string
          updated_at?: string
          valor?: number
          xml_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "solicitacoes_prestador_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      user_favorites: {
        Row: {
          created_at: string
          id: string
          menu_item: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          menu_item: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          menu_item?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendedores: {
        Row: {
          centro_custo: string | null
          created_at: string
          fornecedor_id: string | null
          id: string
          is_merged: boolean
          merged_into_vendedor_id: string | null
          meta: number
          nome: string
          percentual_comissao: number
          status: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          centro_custo?: string | null
          created_at?: string
          fornecedor_id?: string | null
          id?: string
          is_merged?: boolean
          merged_into_vendedor_id?: string | null
          meta?: number
          nome: string
          percentual_comissao?: number
          status?: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          centro_custo?: string | null
          created_at?: string
          fornecedor_id?: string | null
          id?: string
          is_merged?: boolean
          merged_into_vendedor_id?: string | null
          meta?: number
          nome?: string
          percentual_comissao?: number
          status?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendedores_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedores_merged_into_vendedor_id_fkey"
            columns: ["merged_into_vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vendedores_centros_custo: {
        Row: {
          centro_custo_id: string
          created_at: string
          id: string
          meta: number
          percentual_comissao: number
          updated_at: string
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          centro_custo_id: string
          created_at?: string
          id?: string
          meta?: number
          percentual_comissao?: number
          updated_at?: string
          vendedor_id: string
        }
        Update: {
          centro_custo_id?: string
          created_at?: string
          id?: string
          meta?: number
          percentual_comissao?: number
          updated_at?: string
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendedores_centros_custo_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedores_centros_custo_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vinculos_usuario_fornecedor: {
        Row: {
          aprovado_em: string | null
          aprovado_por: string | null
          cnpj_cpf_solicitado: string | null
          created_at: string
          fornecedor_id: string | null
          id: string
          motivo_rejeicao: string | null
          nome_solicitado: string | null
          status: string
          tipo: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          cnpj_cpf_solicitado?: string | null
          created_at?: string
          fornecedor_id?: string | null
          id?: string
          motivo_rejeicao?: string | null
          nome_solicitado?: string | null
          status?: string
          tipo: string
          updated_at?: string
          user_id: string
        }
        Update: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          cnpj_cpf_solicitado?: string | null
          created_at?: string
          fornecedor_id?: string | null
          id?: string
          motivo_rejeicao?: string | null
          nome_solicitado?: string | null
          status?: string
          tipo?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_any_role: {
        Args: {
          _roles: Database["public"]["Enums"]["app_role"][]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_lider_do_solicitante: {
        Args: { _solicitante_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "user"
        | "finance_manager"
        | "finance_analyst"
        | "commercial_manager"
        | "salesperson"
        | "rh_manager"
        | "rh_analyst"
        | "contador"
        | "prestador_servico"
        | "funcionario"
        | "lider_area"
      conta_tipo: "corrente" | "poupanca" | "investimento"
      importancia_nivel: "importante" | "mediano" | "nao_importante"
      pessoa_tipo: "fisica" | "juridica" | "internacional"
      regime_contrato_enum: "prestador_servico" | "funcionario"
      status_contrato: "ativo" | "encerrado" | "suspenso"
      status_geral: "ativo" | "inativo"
      status_pagamento: "pendente" | "pago" | "vencido" | "cancelado"
      tipo_movimentacao: "entrada" | "saida"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "user",
        "finance_manager",
        "finance_analyst",
        "commercial_manager",
        "salesperson",
        "rh_manager",
        "rh_analyst",
        "contador",
        "prestador_servico",
        "funcionario",
        "lider_area",
      ],
      conta_tipo: ["corrente", "poupanca", "investimento"],
      importancia_nivel: ["importante", "mediano", "nao_importante"],
      pessoa_tipo: ["fisica", "juridica", "internacional"],
      regime_contrato_enum: ["prestador_servico", "funcionario"],
      status_contrato: ["ativo", "encerrado", "suspenso"],
      status_geral: ["ativo", "inativo"],
      status_pagamento: ["pendente", "pago", "vencido", "cancelado"],
      tipo_movimentacao: ["entrada", "saida"],
    },
  },
} as const
