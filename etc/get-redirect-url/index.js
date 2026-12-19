const { isString } = require('lodash')
const { getContact } = require('../../utils/highLevel')

const getRedirectUrl = async ({ contactEmail }) => {
  const contact = await getContact(contactEmail).catch((error) => {
    console.error('HighLevel redirect lookup failed', {
      message: error.message,
      upstreamStatus: error.response?.status,
    })
    return null
  })

  if (!contact?.customFields.length) {
    return ''
  }

  const customField = contact.customFields.find(
    (field) => field.id === 'iGzbikeXR3hYsVhyp7jg'
  )

  if (!customField) {
    return ''
  }

  if (!isString(customField.value)) {
    return ''
  }

  return customField.value
}

module.exports = { getRedirectUrl }
