import { IsString, IsOptional, IsEnum } from 'class-validator';
import { ConversationCategory, ConversationPriority } from './shared-enums';

export class CreateConversationDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsString()
  clientId: string;

  @IsOptional()
  @IsEnum(ConversationCategory)
  category?: ConversationCategory;

  @IsOptional()
  @IsEnum(ConversationPriority)
  priority?: ConversationPriority;
} 