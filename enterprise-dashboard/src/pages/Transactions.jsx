import TableView from '../components/TableView'
import { Badge } from '../components/ui'
import { money } from '../utils'
import tx from '../data/transactions.json'

const columns = [
  { key: 'id', label: 'Transaction ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'date', label: 'Date' },
  { key: 'amount', label: 'Amount', render: (r) => money(r.amount) },
  { key: 'method', label: 'Payment method' },
  { key: 'status', label: 'Status', render: (r) => <Badge value={r.status} /> },
]
const filters = [
  { key: 'status', label: 'statuses', options: ['Completed', 'Pending', 'Failed', 'Refunded'] },
  { key: 'method', label: 'methods', options: ['Credit Card', 'PayPal', 'Bank Transfer', 'Apple Pay'] },
]

export default function Transactions() {
  return (
    <>
      <div className="head"><div><h1>Transactions</h1><p className="mu">{tx.length} payments recorded</p></div></div>
      <TableView rows={tx} columns={columns} filters={filters} searchKeys={['id', 'customer', 'method']} placeholder="Search ID, customer or method…" />
    </>
  )
}
