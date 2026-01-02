import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import Product from './Product';

interface ProcessingLogAttributes {
  id: number;
  productId: number;
  stage: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  errorMessage: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProcessingLogCreationAttributes extends Optional<ProcessingLogAttributes, 'id' | 'errorMessage'> {}

class ProcessingLog extends Model<ProcessingLogAttributes, ProcessingLogCreationAttributes> implements ProcessingLogAttributes {
  public id!: number;
  public productId!: number;
  public stage!: string;
  public status!: 'pending' | 'processing' | 'completed' | 'failed';
  public errorMessage!: string | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ProcessingLog.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'product_id',
      references: {
        model: 'products',
        key: 'id',
      },
    },
    stage: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed'),
      allowNull: false,
      defaultValue: 'pending',
    },
    errorMessage: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'error_message',
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'created_at',
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'updated_at',
    },
  },
  {
    sequelize,
    tableName: 'processing_logs',
    timestamps: true,
    underscored: true,
  }
);

ProcessingLog.belongsTo(Product, {
  foreignKey: 'productId',
  as: 'product',
});

Product.hasMany(ProcessingLog, {
  foreignKey: 'productId',
  as: 'processingLogs',
});

export default ProcessingLog;
