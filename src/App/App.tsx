import { useState, type ChangeEvent } from 'react'
import './App.css'

export const UserName = () => {
  const [userName, setUserName] = useState('');

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;
    setUserName(inputValue);
  }

  console.log('обновляем UserName');
  return (
    <label>
      User name:
      <input type='text' value={userName} onChange={onChange}/>
    </label>
  )
}

export const Age = () => {
  const [age, setAge] = useState(0);

  const onIncrement = () => {
    setAge(age + 1);
  }

  const onDecrement = () => {
    setAge(age - 1);
  }

  console.log('обновляем Age');
  return (
    <div style={{ display: 'flex', columnGap: 4 }}>
      <p>Age:</p>
      <button onClick={onDecrement}>-</button>
      <p>{age}</p>
      <button onClick={onIncrement}>+</button>
    </div>
  )
}

const countryOptions = [
  { id: 1, label: 'Belarus', value: 'BY'},
  { id: 2, label: 'Russia', value: 'RU'},
  { id: 3, label: 'USA', value: 'US'},
];

export const AvailableStatus = ({ country } : { country: string }) => {
  const isAvailable = country === 'US';

  console.log('обновляем AvailableStatus');
  return (
    <h2>
      Your country {country} is {isAvailable ? 'available' : 'not available'}
    </h2>
  )
}

export const Country = () => {
  const [country, setCountry] = useState('');

  const onChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const countryValue = event.target.value;
    setCountry(countryValue);
  }

  console.log('обновляем Country');
  return (
    <div>
      <label>
        Country:
        <select value={country} onChange={onChange}>
          {countryOptions.map((countryOption) => (
            <option
              key={countryOption.id}
              value={countryOption.value}
            >
              {countryOption.label}
            </option>
          ))}
        </select>
      </label>
      <AvailableStatus country={country}/>
    </div>
  )
}

const themeOptions = [
  { id: 1, label: 'Dark', value: 'dark' },
  { id: 2, label: 'Light', value: 'light' },
];

const styles = {
  light: { background: 'white', color: 'black' },
  dark: { background: 'black', color: 'white' },
}

export const App = () => {
  const [appTheme, setAppTheme] = useState<'light' | 'dark'>('light');

  const onChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const themeValue = event.target.value as ('light' | 'dark');
    setAppTheme(themeValue);
  }

  console.log('Обновляем App');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        rowGap: 32,
        ...styles[appTheme],
      }}
    >
      <label>
        App Theme:
        <select value={appTheme} onChange={onChange}>
          {themeOptions.map((themeOption) => (
            <option
              key={themeOption.id}
              value={themeOption.value}
            >
              {themeOption.label}
            </option>
          ))}
        </select>
      </label>
      <UserName/>
      <Age/>
      <Country/>
    </div>
  )
}