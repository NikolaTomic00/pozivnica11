export const wedding = {
  names: ['Milica', 'Dušan'],
  day: '2027-10-07',
  deadline: '2027-09-01',
  events: [
    ['13:00', 'Crkveno venčanje', 'Kralja Petra 5', 'Beograd'],
    ['15:00', 'Svečana proslava', 'Hotel Moskva', 'Beograd'],
    ['16:00', 'Građansko venčanje', 'Hotel Moskva', 'Beograd'],
  ],
}

export const dateParts = (day) => day.split('-').reverse()
export const startTime = new Date(wedding.day + 'T' + wedding.events[0][0] + ':00+02:00')
