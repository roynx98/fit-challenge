import { Card } from 'components/common/card'
import React from 'react'

export const ChallangeStats = ({ label, current, target }) => {
  return (
    <Card>
      <h3>{label}</h3>
      <p>Current: {current} </p>
      <p>Percentage: {current / target} </p>
    </Card>
  )
}
