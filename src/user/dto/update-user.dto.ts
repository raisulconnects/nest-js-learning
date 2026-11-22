import { PartialType } from '@nestjs/mapped-types';
import { createUserDto } from './create-user.dto.js';

// Installed a Package called mapped-types which comes from nestjs, this basically grabs all the types defintions from the mentioned one in () and then makes them optional to the main one.
export class UpdateUserDTO extends PartialType(createUserDto) {}
