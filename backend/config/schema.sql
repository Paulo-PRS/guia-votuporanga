-- schema.sql
-- Estrutura do banco de dados do Guia do Cidadão de Votuporanga
-- Rode este arquivo uma vez para criar as tabelas.

DROP TABLE IF EXISTS eventos CASCADE;
DROP TABLE IF EXISTS locais CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  senha_hash VARCHAR(255) NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE locais (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(200) NOT NULL,
  categoria VARCHAR(100) NOT NULL,
  endereco VARCHAR(300) NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  descricao TEXT,
  horario VARCHAR(200),
  custo VARCHAR(100),
  contato VARCHAR(200),
  site_oficial VARCHAR(300),
  comodidades JSONB NOT NULL DEFAULT '{}'::jsonb,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE eventos (
  id SERIAL PRIMARY KEY,
  local_id INTEGER REFERENCES locais(id) ON DELETE SET NULL,
  nome VARCHAR(200) NOT NULL,
  descricao TEXT,
  data_hora TIMESTAMP NOT NULL,
  custo VARCHAR(100),
  contato VARCHAR(200),
  criado_por INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_locais_categoria ON locais(categoria);
CREATE INDEX idx_eventos_local_id ON eventos(local_id);
CREATE INDEX idx_eventos_data_hora ON eventos(data_hora);
