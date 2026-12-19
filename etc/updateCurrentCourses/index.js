const {
  getContact,
  updateContactCustomField,
} = require('../../utils/highLevel')
const { currentCoursesId } = require('./helpers/currentCoursesId')

const updateCurrentCourses = async ({ contactEmail, courseToAdd }) => {
  let contact
  try {
    contact = await getContact(contactEmail)
  } catch (error) {
    throw new Error(`Could not get contact ${contactEmail}: ${error.message}`)
  }
  if (!contact) {
    throw new Error('Contact not found')
  }
  const { customFields, id } = contact

  const currentCourses = customFields.find(
    (field) => field.id === currentCoursesId
  )

  const existingCourses = Array.isArray(currentCourses?.value)
    ? currentCourses.value
    : []
  const uniqueCourses = [...new Set([...existingCourses, courseToAdd])]

  try {
    await updateContactCustomField(id, currentCoursesId, uniqueCourses)
  } catch (error) {
    throw new Error(
      `Could not update contact (email: ${contactEmail}, id: ${id}): ${error.message}`
    )
  }
}

module.exports = { updateCurrentCourses }
