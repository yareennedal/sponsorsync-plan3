import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../db/index.js';

export class SponsorshipCase extends Model {}

SponsorshipCase.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    eventId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'event_id',
    },
    companyId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'company_id',
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'PENDING',
    },
  },
  {
    sequelize,
    modelName: 'SponsorshipCase',
    tableName: 'sponsorship_cases',
    underscored: true,
    timestamps: true,
  }
);