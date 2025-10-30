export interface Employee {
  id:number;
  name: string;
  position: string;
  department: string;
  level: 'junior' | 'mid' | 'senior';
  _id?: string;
}
