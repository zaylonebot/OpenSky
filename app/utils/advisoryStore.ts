let advisoryMessage = ''

export const setAdvisory = (msg: string) => {
  advisoryMessage = msg
}

export const getAdvisory = () => {
  return advisoryMessage
}

export const clearAdvisory = () => {
  advisoryMessage = ''
}