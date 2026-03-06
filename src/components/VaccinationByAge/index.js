import {PieChart, Pie, Legend, Cell} from 'recharts'

const VaccinationByAge = props => {
  const {vaccinationByAge} = props

  return (
    <PieChart width={1000} height={300}>
      <Pie data={vaccinationByAge} dataKey="count" nameKey="ageGroup">
        {vaccinationByAge.map(each => {
          let color = ''

          if (each.ageGroup === '18-44') color = '#2d87bb'
          else if (each.ageGroup === '45-60') color = '#a3df9f'
          else color = '#64c2a6'

          return <Cell key={each.ageGroup} fill={color} />
        })}
      </Pie>

      <Legend />
    </PieChart>
  )
}

export default VaccinationByAge
