export interface ItemLayout {
  desktop_cols?: number;
  desktop_rows?: number;
  mobile_cols?: number;
  mobile_rows?: number;
  tablet_cols?: number;
  tablet_rows?: number;
}

export interface ColumnLayout {
  desktop?: number | string;
  mobile?: number | string;
  tablet?: number | string;
}
