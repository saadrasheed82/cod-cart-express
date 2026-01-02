import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface ProductAttributes {
  id: number;
  amazonAsin: string;
  title: string;
  description: string | null;
  originalImageUrl: string | null;
  price: number | null;
  sourceData: object | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProductCreationAttributes extends Optional<ProductAttributes, 'id' | 'description' | 'originalImageUrl' | 'price' | 'sourceData'> {}

class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
  public id!: number;
  public amazonAsin!: string;
  public title!: string;
  public description!: string | null;
  public originalImageUrl!: string | null;
  public price!: number | null;
  public sourceData!: object | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Product.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    amazonAsin: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
      field: 'amazon_asin',
    },
    title: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    originalImageUrl: {
      type: DataTypes.STRING(1000),
      allowNull: true,
      field: 'original_image_url',
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    sourceData: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'source_data',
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
    tableName: 'products',
    timestamps: true,
    underscored: true,
  }
);

export default Product;
