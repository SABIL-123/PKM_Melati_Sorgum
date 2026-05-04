/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
  description?: string;
}

export interface Stat {
  id: number;
  label: string;
  value: string;
  icon: React.ReactNode;
}
