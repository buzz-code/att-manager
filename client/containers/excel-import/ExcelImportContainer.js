import React from 'react';

import * as entities from '../../constants/entity';
import * as titles from '../../constants/entity-title';
import ExcelImport from '../../../common-modules/client/components/excel-import/ExcelImport';

const title = 'העלאת קובץ';
const columnTitles = {
  tz: 'תעודת זהות',
  name: 'שם',
  phone: 'טלפון',
  phone2: 'טלפון נייח',
  address: 'כתובת',
  city: 'עיר',
  mother_phone: 'נייד אם',
  father_phone: 'נייד אב',
  birth_date: 'תאריך לידה',
  school_klass: 'כיתת תיכון',
  father_name: 'שם מלא אב',
  comment: 'הערה',
  year: 'שנה',
  key: 'מזהה',
  student_tz: 'מספר תז',
  klass_id: 'כיתה',
  lesson_id: 'שיעור',
  teacher_id: 'מורה',
  day_count: 'מספר ימים',
  lesson_count: 'מספר שיעורים',
  start_date: 'תאריך התחלה',
  end_date: 'תאריך סיום',
};

const withTitles = (columns) =>
  columns.map((field) => ({ field, title: columnTitles[field] || field }));

const supportedEntities = [
  {
    value: entities.TEACHERS,
    title: titles.TEACHERS,
    columns: withTitles(['tz', 'name', 'phone', 'phone2', 'address', 'city']),
  },
  {
    value: entities.STUDENTS,
    title: titles.STUDENTS,
    columns: withTitles([
      'tz',
      'name',
      'address',
      'city',
      'phone',
      'mother_phone',
      'father_phone',
      'birth_date',
      'school_klass',
      'father_name',
      'comment',
      'year',
    ]),
  },
  { value: entities.LESSONS, title: titles.LESSONS, columns: withTitles(['key', 'name', 'year']) },
  { value: entities.KLASSS, title: titles.KLASSS, columns: withTitles(['key', 'name', 'year']) },
  {
    value: entities.STUDENT_KLASSES,
    title: titles.STUDENT_KLASSES,
    columns: withTitles(['student_tz', 'klass_id', 'year', 'start_date', 'end_date']),
  },
  {
    value: entities.LESSON_EXCLUDED_STUDENTS,
    title: titles.LESSON_EXCLUDED_STUDENTS,
    columns: withTitles(['student_tz', 'lesson_id', 'year']),
  },
  {
    value: entities.GROUPS,
    title: titles.GROUPS,
    columns: withTitles(['klass_id', 'teacher_id', 'lesson_id', 'day_count', 'lesson_count', 'year']),
  },
  { value: entities.ATT_TYPES, title: titles.ATT_TYPES, columns: withTitles(['key', 'name']) },
];

const ExcelImportContainer = () => {
  return <ExcelImport title={title} supportedEntities={supportedEntities} />;
};

export default ExcelImportContainer;
