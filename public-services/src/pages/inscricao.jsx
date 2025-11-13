import React, { useState } from 'react'
import { validateForm } from '../utils/validation'

const Inscricao = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cidade: '',
    estado: '',
    tipoCadastro: 'cidadão',
    mensagem: ''
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm(formData)
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    setIsSubmitting(true)
    
    try {

      const response = await fetch('http://localhost:3000/api/inscricoes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome: formData.nome,
          email: formData.email,
          telefone: formData.telefone,
          cidade: formData.cidade,
          estado: formData.estado,
          tipo_cadastro: formData.tipoCadastro, 
          mensagem: formData.mensagem
        })
      })
      
      const result = await response.json()
      
      if (result.success) {
    
        setIsSubmitted(true)
        setFormData({
          nome: '',
          email: '',
          telefone: '',
          cidade: '',
          estado: '',
          tipoCadastro: 'cidadão',
          mensagem: ''
        })
      } else {
        setErrors({ submit: result.error || 'Erro ao realizar cadastro' })
      }
      
    } catch (error) {
      setErrors({ submit: 'Erro de conexão com o servidor' })
    } finally {
      setIsSubmitting(false)
    }
  }
  if (isSubmitted) {
    return (
      <div className="inscricao">
        <div className="container">
          <div className="success-message">
            <i className="fas fa-check-circle"></i>
            <h2>Cadastro Realizado com Sucesso!</h2>
            <p>Em breve entraremos em contato com mais informações.</p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="btn-primary"
            >
              Fazer Novo Cadastro
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="inscricao">
      <div className="container">
        <div className="form-container">
          <h1>Cadastre-se no Programa</h1>
          <p>Junte-se à nossa rede de cidades sustentáveis</p>
          
          <form onSubmit={handleSubmit} className="registration-form">
            <div className="form-group">
              <label htmlFor="nome">Nome Completo *</label>
              <input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                className={errors.nome ? 'error' : ''}
                placeholder="Digite seu nome completo"
              />
              {errors.nome && <span className="error-message">{errors.nome}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                placeholder="seu@email.com"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="telefone">Telefone *</label>
              <input
                type="tel"
                id="telefone"
                name="telefone"
                value={formData.telefone}
                onChange={handleChange}
                className={errors.telefone ? 'error' : ''}
                placeholder="(11) 99999-9999"
              />
              {errors.telefone && <span className="error-message">{errors.telefone}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cidade">Cidade *</label>
                <input
                  type="text"
                  id="cidade"
                  name="cidade"
                  value={formData.cidade}
                  onChange={handleChange}
                  className={errors.cidade ? 'error' : ''}
                  placeholder="Sua cidade"
                />
                {errors.cidade && <span className="error-message">{errors.cidade}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="estado">Estado *</label>
                <select
                  id="estado"
                  name="estado"
                  value={formData.estado}
                  onChange={handleChange}
                  className={errors.estado ? 'error' : ''}
                >
                  <option value="">Selecione...</option>
                  <option value="SP">São Paulo</option>
                  <option value="RJ">Rio de Janeiro</option>
                  <option value="MG">Minas Gerais</option>
                  <option value="RS">Rio Grande do Sul</option>
                  <option value="PR">Paraná</option>
                  <option value="SC">Santa Catarina</option>
                  <option value="BA">Bahia</option>
                  <option value="PE">Pernambuco</option>
                </select>
                {errors.estado && <span className="error-message">{errors.estado}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="tipoCadastro">Tipo de Cadastro</label>
              <select
                id="tipoCadastro"
                name="tipoCadastro"
                value={formData.tipoCadastro}
                onChange={handleChange}
              >
                <option value="cidadão">Cidadão</option>
                <option value="empresa">Empresa</option>
                <option value="org público">Órgão Público</option>
                <option value="ong">ONG</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="mensagem">Mensagem (Opcional)</label>
              <textarea
                id="mensagem"
                name="mensagem"
                value={formData.mensagem}
                onChange={handleChange}
                rows="4"
                placeholder="Conte-nos sobre seu interesse no programa..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn-primary btn-large"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Enviando...
                </>
              ) : (
                'Cadastrar'
              )}  
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Inscricao