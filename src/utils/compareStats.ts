export const compareStats = (p1: any, p2: any) => {
  let p1Win = 0
  let p2Win = 0

  const result = Object.keys(p1.stats).map((key) => {
    const a = p1.stats[key]
    const b = p2.stats[key]

    let winner = "draw"
    if (a > b) {
      p1Win++
      winner = p1.name
    } else if (b > a) {
      p2Win++
      winner = p2.name
    }

    return {
      stat: key,
      a,
      b,
      winner
    }
  })

  let finalWinner = "draw"
  if (p1Win > p2Win) finalWinner = p1.name
  if (p2Win > p1Win) finalWinner = p2.name

  return { result, finalWinner }
}
