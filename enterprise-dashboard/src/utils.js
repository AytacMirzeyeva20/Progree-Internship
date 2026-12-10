export const money = (n) => '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 })
export const num = (n) => Number(n).toLocaleString('en-US')
