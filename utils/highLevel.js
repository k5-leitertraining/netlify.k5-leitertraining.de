const axios = require('axios')

const api = axios.create({
  baseURL: 'https://services.leadconnectorhq.com',
  timeout: 4000,
})

const getConfig = () => {
  const locationId = process.env.GOHIGHLEVEL_LOCATION_ID?.trim()
  const token = process.env.GOHIGHLEVEL_PRIVATE_INTEGRATION_TOKEN?.trim()
  if (!locationId || !token) {
    throw new Error(
      'Missing HighLevel location ID or private integration token'
    )
  }

  return {
    locationId,
    headers: {
      Authorization: `Bearer ${token}`,
      Version: '2021-07-28',
    },
  }
}

const getContact = async (email) => {
  const { locationId, headers } = getConfig()
  const { data } = await api.get('/contacts/search/duplicate', {
    headers,
    params: { locationId, email },
  })

  const contact = data?.contact
  if (contact === null) return null
  if (!contact?.id || !Array.isArray(contact.customFields)) {
    throw new Error('Invalid HighLevel contact response')
  }
  return contact
}

const getContactCustomFields = async () => {
  const { locationId, headers } = getConfig()
  const { data } = await api.get(
    `/locations/${encodeURIComponent(locationId)}/customFields`,
    { headers, params: { model: 'contact' } }
  )

  if (!Array.isArray(data?.customFields)) {
    throw new Error('Invalid HighLevel custom fields response')
  }
  return data.customFields
}

const updateContactCustomField = async (contactId, fieldId, fieldValue) => {
  const { headers } = getConfig()
  await api.put(
    `/contacts/${encodeURIComponent(contactId)}`,
    { customFields: [{ id: fieldId, fieldValue }] },
    { headers }
  )
}

module.exports = {
  getContact,
  getContactCustomFields,
  updateContactCustomField,
}
