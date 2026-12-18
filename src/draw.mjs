export function pick(n) {
  if (!Number.isInteger(n)||n<1||n>5000) throw new RangeError('Invalid draw size')
  const buf=new Uint32Array(1),limit=2**32-(2**32%n)
  do { crypto.getRandomValues(buf) } while(buf[0]>=limit)
  return buf[0]%n
}
export function list(existing,input,repeat){
 const values=existing.concat(input.split(/[\r\n,;]+/).map(s=>s.trim()).filter(Boolean))
 return repeat?values:[...new Set(values)]
}