export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }
  
  export const validatePhone = (phone) => {
    const phoneRegex = /^\(?\d{2}\)?[\s-]?\d{4,5}-?\d{4}$/
    return phoneRegex.test(phone)
  }
  
  export const validateRequired = (value) => {
    return value && value.trim().length > 0
  }
  
  export const validateForm = (formData) => {
    const errors = {}
  
    if (!validateRequired(formData.nome)) {
      errors.nome = 'Nome é obrigatório'
    }
  
    if (!validateRequired(formData.email)) {
      errors.email = 'Email é obrigatório'
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Email inválido'
    }
  
    if (!validateRequired(formData.telefone)) {
      errors.telefone = 'Telefone é obrigatório'
    } else if (!validatePhone(formData.telefone)) {
      errors.telefone = 'Telefone inválido'
    }
  
    if (!validateRequired(formData.cidade)) {
      errors.cidade = 'Cidade é obrigatória'
    }
  
    if (!validateRequired(formData.estado)) {
      errors.estado = 'Estado é obrigatório'
    }
  
    return errors
  }