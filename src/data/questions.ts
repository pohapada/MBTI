export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';
export type Pole = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export interface Question { id: number; dimension: Dimension; pole: Pole; }

// The translated wording lives at questions.{id} in every locale file.
export const questions: Question[] = [
  {id:1,dimension:'EI',pole:'E'},{id:2,dimension:'SN',pole:'S'},{id:3,dimension:'TF',pole:'F'},{id:4,dimension:'JP',pole:'J'},
  {id:5,dimension:'EI',pole:'I'},{id:6,dimension:'SN',pole:'N'},{id:7,dimension:'TF',pole:'T'},{id:8,dimension:'JP',pole:'P'},
  {id:9,dimension:'EI',pole:'E'},{id:10,dimension:'SN',pole:'S'},{id:11,dimension:'TF',pole:'F'},{id:12,dimension:'JP',pole:'J'},
  {id:13,dimension:'EI',pole:'I'},{id:14,dimension:'SN',pole:'N'},{id:15,dimension:'TF',pole:'T'},{id:16,dimension:'JP',pole:'P'},
  {id:17,dimension:'EI',pole:'E'},{id:18,dimension:'SN',pole:'S'},{id:19,dimension:'TF',pole:'F'},{id:20,dimension:'JP',pole:'J'},
  {id:21,dimension:'EI',pole:'I'},{id:22,dimension:'SN',pole:'N'},{id:23,dimension:'TF',pole:'T'},{id:24,dimension:'JP',pole:'P'},
  {id:25,dimension:'EI',pole:'E'},{id:26,dimension:'SN',pole:'S'},{id:27,dimension:'TF',pole:'F'},{id:28,dimension:'JP',pole:'J'},
  {id:29,dimension:'EI',pole:'I'},{id:30,dimension:'SN',pole:'N'},{id:31,dimension:'TF',pole:'T'},{id:32,dimension:'JP',pole:'P'},
  {id:33,dimension:'EI',pole:'E'},{id:34,dimension:'SN',pole:'S'},{id:35,dimension:'TF',pole:'F'},{id:36,dimension:'JP',pole:'J'},
  {id:37,dimension:'EI',pole:'I'},{id:38,dimension:'SN',pole:'N'},{id:39,dimension:'TF',pole:'T'},{id:40,dimension:'JP',pole:'P'},
  {id:41,dimension:'EI',pole:'E'},{id:42,dimension:'SN',pole:'S'},{id:43,dimension:'TF',pole:'F'},{id:44,dimension:'JP',pole:'J'},
  {id:45,dimension:'EI',pole:'I'},{id:46,dimension:'SN',pole:'N'},{id:47,dimension:'TF',pole:'T'},{id:48,dimension:'JP',pole:'P'},
  {id:49,dimension:'EI',pole:'E'},{id:50,dimension:'SN',pole:'S'},{id:51,dimension:'TF',pole:'F'},{id:52,dimension:'JP',pole:'J'},
  {id:53,dimension:'EI',pole:'I'},{id:54,dimension:'SN',pole:'N'},{id:55,dimension:'TF',pole:'T'},{id:56,dimension:'JP',pole:'P'},
  {id:57,dimension:'EI',pole:'E'},{id:58,dimension:'SN',pole:'N'},{id:59,dimension:'TF',pole:'T'},{id:60,dimension:'JP',pole:'J'}
];
