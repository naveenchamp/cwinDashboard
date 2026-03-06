import {PieChart, Pie, Legend, Cell} from 'recharts'

const VaccinationByGender = props => {
  const {vaccinationByGender} = props

  return (
    <PieChart width={1000} height={300}>
      <Pie data={vaccinationByGender} dataKey="count" nameKey="gender">
        {vaccinationByGender.map(each => {
          let color = ''

          if (each.gender === 'Male') color = '#f54394'
          else if (each.gender === 'Female') color = '#5a8dee'
          else color = '#2cc6c6'

          return <Cell key={each.gender} fill={color} />
        })}
      </Pie>

      <Legend />
    </PieChart>
  )
}

export default VaccinationByGender
