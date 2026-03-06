import {BarChart, Bar, XAxis, YAxis, Legend} from 'recharts'

const VaccinationCoverage = props => {
  const {vaccinationCoverageDetails} = props

  return (
    <BarChart width={1000} height={300} data={vaccinationCoverageDetails}>
      <XAxis dataKey="vaccineDate" stroke="#6c757d" />
      <YAxis stroke="#6c757d" />
      <Legend />
      <Bar dataKey="dose1" fill="#5a8dee" barSize={20} />
      <Bar dataKey="dose2" fill="#f54394" barSize={20} />
    </BarChart>
  )
}

export default VaccinationCoverage
