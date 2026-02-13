import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import * as React from 'react';
import {
  FormControlBoxStyled,
  IconGroupBox,
  IconInnerBox,
  RadioBox,
  RadioGroupStyled,
  StyledTypography,
} from './styled';

export interface RadioDropdownItemProps {
  content?: React.ReactComponentElement<any>;
  icons?: React.ReactComponentElement<any>[];
  label?: string;
}

interface RadioDropdownProps {
  currentValue?: string;
  items: RadioDropdownItemProps[];
  onChange?: (value: string) => void;
}

function ItemIcons({ item }: { item: RadioDropdownItemProps }) {
  return (
    <IconGroupBox key="icon-group-box">
      {item.icons?.map((icon, index) => (
        <IconInnerBox key={'icon-inner-box-' + index}>{icon}</IconInnerBox>
      ))}
    </IconGroupBox>
  );
}

function FormControlBox({ item, value }: { item: RadioDropdownItemProps; value: string }) {
  const label = item.label ? (
    <StyledTypography>{item.label}</StyledTypography>
  ) : (
    <ItemIcons item={item} />
  );

  return (
    <FormControlBoxStyled>
      <FormControlLabel control={<Radio />} label={label} value={value} />
      {item.label ? <ItemIcons item={item} /> : null}
    </FormControlBoxStyled>
  );
}

function RadioDropdown({ items, onChange, currentValue = '' }: RadioDropdownProps) {
  const [selectedValue, setSelectedValue] = React.useState<string>(currentValue);

  const handleChange = (event) => {
    const value = event.target.value;
    setSelectedValue(value);
    onChange && onChange(value);
  };

  return (
    <RadioGroupStyled key="radio-group" onChange={handleChange} value={selectedValue}>
      <Divider key="divider-outside" />
      {items.map((item, index) => (
        <div key={index}>
          <RadioBox>
            <FormControlBox item={item} value={index.toString()} />
            <Collapse in={selectedValue === index.toString()}>{item.content}</Collapse>
          </RadioBox>
          <Divider />
        </div>
      ))}
    </RadioGroupStyled>
  );
}

export default RadioDropdown;
