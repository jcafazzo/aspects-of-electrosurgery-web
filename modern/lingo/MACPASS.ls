-- ===== member 17 [script] name='' spec=0001
on exitFrame
  highlight3
  updatestage
  go the frame
end

-- ===== member 18 [script] name='' spec=0001
on exitFrame
  global gUserName,gUserFileNumber
  set gUserName=field "UserName"
  set gUserFileNumber=field "GetFile"
  go the frame
end

-- ===== member 19 [script] name='' spec=0001
on exitFrame
  highlight5
  updatestage
  go the frame
end

-- ===== member 21 [script] name='' spec=0001
on exitFrame
  continue
end

-- ===== member 22 [script] name='' spec=0001
on highlight9
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        put "-- You must enter a username first --" into field "DummyNewName"
        updatestage
        go the frame
        if the mouseUp then
          abort
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          go  to frame 6
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          go "quit"
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
end

-- ===== member 23 [script] name='' spec=0001
on exitFrame
  if field "UserAesFilelost" = "yes" then
    go frame 44
  end if
end

-- ===== member 24 [script] name='' spec=0001
on exitFrame
  clearGlobals
  put "" into field "001Password"
  put "" into field "AesField"
  put "" into field "EnterName"
  put "" into field "UserName"
  put "" into field "AesLines"
  put "" into field "confirmed"
  put "" into field "FileNumber"
  put "" into field "GetFile"
  put "" into field "Password"
  put "--Click Here to Enter Your Password--" into field "DummyPassword"
  put "----Click Here to Enter Your Name----" into field "DummyEnterName" 
 
  
  
end

-- ===== member 34 [script] name='' spec=0001
on exitFrame
  highlight
  go the frame
end

-- ===== member 35 [script] name='' spec=0003
on readFile
  global gUserName,gpath
  set gpath = field "MACPATH"
  set gUseName = field "UserName"
  if objectP (myFile) then set myFile= 0
  set myFile = new(xtra "fileio")
  --set Aes=("gpath&:Aes:Aes.txt")
  set Aes= gpath&(":Aes:Aes.txt")
  if not voidP(Aes) and not (Aes= EMPTY) then
    openFile(myFile, Aes, 1)
    if status (myFile) = 0 then
      set theFile = readFile(myFile)
      put theFile into field "Aes"
      put "No" into field "AesFileLost"
    else
      alert gUserName&" the Aes folder or the Aes.txt file are missing. Please check to see if both of these items exist on your C drive"
      put "Yes" into field "AesFileLost"
      go "AesFileLost"
    end if
  end if
  closeFile(myFile)
  set myFile =0
end

-- ===== member 37 [script] name='' spec=0003
on highlight
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "yesAMC"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "exit2"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if

-- ===== member 38 [script] name='' spec=0003
on highlight2
  global guserfirstname 
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if field "EnterName"="" then
          put "You must enter your name to continue" into field "DummyEnterName" 
          updatestage
          --alert "You must enter a name"
          go to frame 15
        else
          go "verify"
          abort
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "no"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
end

-- ===== member 39 [script] name='' spec=0001
on exitframe
  FileNumber
  updatestage
  continue
end

-- ===== member 40 [script] name='' spec=0001
on exitFrame
  FileNumber
  if field "confirmed" ="yes" then
    go to "confirmed"
  else
    go to "lostfile"
  end if
end if


end

-- ===== member 41 [script] name='' spec=0001
on exitFrame
  global gpath
  clearglobals
  put getOsdirectory() into field "MAC"
  set the itemDelimiter = ":"
  put item 1 of field "MAC" into field "MACPATH"
  set gpath = field "MACPATH"
end

-- ===== member 42 [script] name='' spec=0001
on exitFrame
  readFromFile
end

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  highlight2
  updatestage
  go the frame
end

-- ===== member 45 [script] name='' spec=0003
on StartMovie 
  clearglobals
  --------------------------Encryption Fields--------------------------
  
  put "" into field "encryption1Num1"
  put "" into field "encryption1Num2"
  put "" into field "encryption1Num3"
  put "" into field "encryption1Num4"
  
  put "" into field "encryption"
  put "" into field "encryptionNum"
  put "" into field "encryption1"
  put "" into field "encryption2"
  put "" into field "encryption3"
  put "" into field "encryption4"
  
  put "" into field "passwordecrypted"
  put "" into field "lastletters"
  put "" into field "passwordecrypted"
  
  put "" into field "numberofwords"
  put "" into field "passwordUnencrypted1"
  put "" into field "passwordUnencrypted2"
  put "" into field "passwordUnencrypted3"
  put "" into field "passwordUnencrypted4"
  put "" into field "lastletters2"
  
  put "" into field "translation1"
  put "" into field "translation2"
  put "" into field "translation3"
  put "" into field "translation4"
  
  put "" into field "UnencryptedmasterPassword"
  
  ----------------------------------------------------------------------
  
  put "" into field "001Password"
  put "" into field "EnterName"
  put "" into field "UserName"
  put "" into field "AesLines"
  put "" into field "FileNumber"
  put "" into field "GetFile"
  put "" into field "Password"
  put "" into field "NewName"
  put "" into field "NewPassword"
  put "" into field "NewPassword2"
  put "" into field "NewPassword3"
  put "Click Here to Confirm Your Password" into field "NewPassword4"
  put "--Click Here to Enter Your Password--" into field "DummyPassword"
  put "----Click Here to Enter Your Name----" into field "DummyEnterName"
  put "----Click Here to Enter Your Name----" into field "DummyNewName"
  put "- You must enter your password again -" into field "DummyNewPassword4"
  set the keyDownScript to "checkKey"
  put"----Enter your new password here----"into field "DummyNewPassword"
  updatestage
  
  
  repeat with ss = 43 to 48
    set the cursor of sprite (ss) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  readFromFile
end

-- ===== member 46 [script] name='' spec=0003
on lookforUser
  global gUserName,alist
  set gUserName = field "UserName"
  set alist = line 1 to 1000 of field "AesField"
  if alist = gUserName then
    put "yes" into field "Confirmed"
   alert gUserName&" your previous use of this CD has been confirmed"
    FileNumber
    go "confirmed"
  else
    alert gUserName&" there is no previous record of you using this CD"
    go "lostfile"
  end if
  updatestage
end

-- ===== member 47 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  put the number of lines in field "AesField" into lineCounter
  put lineCounter into field "AesLines"
  continue
end

-- ===== member 48 [script] name='' spec=0003
on checkKey
  if the key = RETURN then
    dontPassEvent
  end if
end

-- ===== member 52 [script] name='' spec=0003
on readFromFile
  global gUserName,gpath
  set gpath = field "MACPATH"
  set gUserName=field "UserName"
  if objectP (myFile) then set myFile= 0
  set myFile = new(xtra "fileio")
  -- set Aes=("gpath&:Aes:Aes.txt")
    set Aes= gpath&(":Aes:Aes.txt")
  if not voidP(Aes) and not (Aes= EMPTY) then
    openFile(myFile, Aes, 1)
    if status (myFile) = 0 then
      set theFile = readFile(myFile)
      put theFile into field "AesField"
      put "no" into field "UserAesfileLost"
    end if
  end if
  closeFile(myFile)
  set myFile =0
end

-- ===== member 55 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  put the number of lines in field "AesField" into lineCounter
  put lineCounter into field "AesLines"
  updatestage
end

-- ===== member 56 [script] name='' spec=0001
on exitFrame
  readFromFileAesUserFile
  translation
  updatestage
  continue
end

-- ===== member 57 [script] name='' spec=0001
on exitFrame
  go to frame 6
end

-- ===== member 58 [script] name='' spec=0001
on exitFrame
  if field "lost" = "yes" then
    go frame 44
  end if
end

-- ===== member 63 [script] name='' spec=0003
on FileNumber
  set alist4 = line 1 to 1000 of field "AesField"
  
  if field "EnterName" = line 1 of alist4 then
    put "1" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 2 of alist4 then
    put "2" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 3 of alist4 then
    put "3" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 4 of alist4 then
    put "4" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 5 of alist4 then
    put "5" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 6 of alist4 then
    put "6" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 7 of alist4 then
    put "7" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 8 of alist4 then
    put "8" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 9 of alist4 then
    put "9" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 10 of alist4 then
    put "10" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 11 of alist4 then
    put "11" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 12 of alist4 then
    put "12" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 13 of alist4 then
    put "13" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 14 of alist4 then
    put "14" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 15 of alist4 then
    put "15" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 16 of alist4 then
    put "16" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 17 of alist4 then
    put "17" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 18 of alist4 then
    put "18" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 19 of alist4 then
    put "19" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 20 of alist4 then
    put "20" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 21 of alist4 then
    put "21" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 22 of alist4 then
    put "22" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 23 of alist4 then
    put "23" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 24 of alist4 then
    put "24" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 25 of alist4 then
    put "25" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 26 of alist4 then
    put "26" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 27 of alist4 then
    put "27" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 28 of alist4 then
    put "28" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 29 of alist4 then
    put "29" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 30 of alist4 then
    put "30" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 31 of alist4 then
    put "31" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 32 of alist4 then
    put "32" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 33 of alist4 then
    put "33" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 34 of alist4 then
    put "34" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 35 of alist4 then
    put "35" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 36 of alist4 then
    put "36" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 37 of alist4 then
    put "37" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 38 of alist4 then
    put "38" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 39 of alist4 then
    put "39" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 40 of alist4 then
    put "40" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 41 of alist4 then
    put "41" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 42 of alist4 then
    put "42" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 43 of alist4 then
    put "43" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 44 of alist4 then
    put "44" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 45 of alist4 then
    put "45" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 46 of alist4 then
    put "46" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 47 of alist4 then
    put "47" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 48 of alist4 then
    put "48" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 49 of alist4 then
    put "49" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 50 of alist4 then
    put "50" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 51 of alist4 then
    put "51" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 52 of alist4 then
    put "52" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 53 of alist4 then
    put "53" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 54 of alist4 then
    put "54" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 55 of alist4 then
    put "55" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 56 of alist4 then
    put "56" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 57 of alist4 then
    put "57" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 58 of alist4 then
    put "58" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 59 of alist4 then
    put "59" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 60 of alist4 then
    put "60" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 61 of alist4 then
    put "61" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 62 of alist4 then
    put "62" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 63 of alist4 then
    put "63" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 64 of alist4 then
    put "64" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 65 of alist4 then
    put "65" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 66 of alist4 then
    put "66" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 67 of alist4 then
    put "67" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 68 of alist4 then
    put "68" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 69 of alist4 then
    put "69" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 70 of alist4 then
    put "70" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 71 of alist4 then
    put "71" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 72 of alist4 then
    put "72" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 73 of alist4 then
    put "73" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 74 of alist4 then
    put "74" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 75 of alist4 then
    put "75" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 76 of alist4 then
    put "76" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 77 of alist4 then
    put "77" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 78 of alist4 then
    put "78" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 79 of alist4 then
    put "79" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 80 of alist4 then
    put "80" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 81 of alist4 then
    put "81" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 82 of alist4 then
    put "82" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 83 of alist4 then
    put "83" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 84 of alist4 then
    put "84" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 85 of alist4 then
    put "85" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 86 of alist4 then
    put "86" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 87 of alist4 then
    put "87" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 88 of alist4 then
    put "88" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 89 of alist4 then
    put "89" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 90 of alist4 then
    put "90" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 91 of alist4 then
    put "91" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 92 of alist4 then
    put "92" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 93 of alist4 then
    put "93" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 94 of alist4 then
    put "94" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 95 of alist4 then
    put "95" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 96 of alist4 then
    put "96" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 97 of alist4 then
    put "97" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 98 of alist4 then
    put "98" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 99 of alist4 then
    put "99" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 100 of alist4 then
    put "100" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 101 of alist4 then
    put "101" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 102 of alist4 then
    put "102" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 103 of alist4 then
    put "103" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 104 of alist4 then
    put "104" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 105 of alist4 then
    put "105" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 106 of alist4 then
    put "106" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 107 of alist4 then
    put "107" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 108 of alist4 then
    put "108" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 109 of alist4 then
    put "109" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 110 of alist4 then
    put "110" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 111 of alist4 then
    put "111" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 112 of alist4 then
    put "112" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 113 of alist4 then
    put "113" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 114 of alist4 then
    put "114" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 115 of alist4 then
    put "115" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 116 of alist4 then
    put "116" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 117 of alist4 then
    put "117" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 118 of alist4 then
    put "118" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 119 of alist4 then
    put "119" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 120 of alist4 then
    put "120" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 121 of alist4 then
    put "121" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 122 of alist4 then
    put "122" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 123 of alist4 then
    put "123" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 124 of alist4 then
    put "124" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 125 of alist4 then
    put "125" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 126 of alist4 then
    put "126" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 127 of alist4 then
    put "127" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 128 of alist4 then
    put "128" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 129 of alist4 then
    put "129" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 130 of alist4 then
    put "130" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 131 of alist4 then
    put "131" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 132 of alist4 then
    put "132" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 133 of alist4 then
    put "133" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 134 of alist4 then
    put "134" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 135 of alist4 then
    put "135" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 136 of alist4 then
    put "136" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 137 of alist4 then
    put "137" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 138 of alist4 then
    put "138" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 139 of alist4 then
    put "139" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 140 of alist4 then
    put "140" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 141 of alist4 then
    put "141" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 142 of alist4 then
    put "142" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 143 of alist4 then
    put "143" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 144 of alist4 then
    put "144" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 145 of alist4 then
    put "145" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 146 of alist4 then
    put "146" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 147 of alist4 then
    put "147" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 148 of alist4 then
    put "148" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 149 of alist4 then
    put "149" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 150 of alist4 then
    put "150" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 151 of alist4 then
    put "151" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 152 of alist4 then
    put "152" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 153 of alist4 then
    put "153" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 154 of alist4 then
    put "154" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 155 of alist4 then
    put "155" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 156 of alist4 then
    put "156" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 157 of alist4 then
    put "157" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 158 of alist4 then
    put "158" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 159 of alist4 then
    put "159" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 160 of alist4 then
    put "160" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 161 of alist4 then
    put "161" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 162 of alist4 then
    put "162" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 163 of alist4 then
    put "163" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 164 of alist4 then
    put "164" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 165 of alist4 then
    put "165" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 166 of alist4 then
    put "166" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 167 of alist4 then
    put "167" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 168 of alist4 then
    put "168" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 169 of alist4 then
    put "169" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 170 of alist4 then
    put "170" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 171 of alist4 then
    put "171" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 172 of alist4 then
    put "172" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 173 of alist4 then
    put "173" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 174 of alist4 then
    put "174" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 175 of alist4 then
    put "175" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 176 of alist4 then
    put "176" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 177 of alist4 then
    put "177" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 178 of alist4 then
    put "178" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 179 of alist4 then
    put "179" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 180 of alist4 then
    put "180" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 181 of alist4 then
    put "181" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 182 of alist4 then
    put "182" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 183 of alist4 then
    put "183" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 184 of alist4 then
    put "184" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 185 of alist4 then
    put "185" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 186 of alist4 then
    put "186" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 187 of alist4 then
    put "187" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 188 of alist4 then
    put "188" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 189 of alist4 then
    put "189" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 190 of alist4 then
    put "190" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 191 of alist4 then
    put "191" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 192 of alist4 then
    put "192" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 193 of alist4 then
    put "193" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 194 of alist4 then
    put "194" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 195 of alist4 then
    put "195" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 196 of alist4 then
    put "196" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 197 of alist4 then
    put "197" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 198 of alist4 then
    put "198" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 199 of alist4 then
    put "199" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 200 of alist4 then
    put "200" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  FileNumber2
  
end

-- ===== member 64 [script] name='' spec=0001
on exitFrame
  highlight4
  updatestage
  go the frame
end

-- ===== member 65 [script] name='' spec=0003
on highlight3
  global guserfirstname 
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        checkPw
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (44) then
    repeat while rollOver (44)
      go to frame 37
      abort
    end repeat
  end if
end

-- ===== member 66 [script] name='' spec=0001
on exitFrame
-- readfromfile2
  put line 3 of field "UserData" into field "001Password"
end

-- ===== member 67 [script] name='' spec=0003
on highlight4
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        checkPw2
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
end

-- ===== member 70 [script] name='' spec=0003
on highlight5
  global guserfirstname 
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        put "-You must enter your name here first!-" into field "DummyEnterName"
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "no"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (9) then
    repeat while rollOver (9)
      put "" into field "DummyEnterName"
      updatestage
      go to frame 17
      abort
    end repeat
  end if
  
end

-- ===== member 71 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 76 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "macstart"
end

-- ===== member 78 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 80 [script] name='' spec=0001
on exitFrame
  highlightAMC
  updatestage
  go the frame
end

-- ===== member 81 [script] name='' spec=0003
on highlightAMC
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "yes"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "no"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if

-- ===== member 82 [script] name='' spec=0003
on highlight8
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        put "-- Enter your new password here --" into field "DummyNewPassword"
        updatestage
        go the frame
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go  to frame 6
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (9) then
    repeat while rollOver (9)
      go to frame 87
      abort
    end repeat
  end if
  
  
end

-- ===== member 83 [script] name='' spec=0001
on exitFrame
  highlight6
  put ""into field "confirmed"
  updatestage
  go the frame
end

-- ===== member 84 [field] name='DummyPassword' spec=000000030001ffffffffffff0000000000000016015500160005000f
on keydown
  global gInputBuffer
  if the key = return then 
    do the frameLabel
    put " " into field "Password"
    abort
  end if  
  if charToNum(the key) <> 13 then
    put "*" after field "Password"
    put the key after gInputBuffer
  end if
  put the key&&charToNum(the key)&&gInputBuffer
  dontPassEvent
end

on keyup
  if the key = return then  put " " into field "Password"  
  dontPassEvent
end

-- ===== member 87 [script] name='' spec=0003
on readFromFileAesUserFile
  global gGetFile,gpath
  set gpath = field "MACPATH"
  set gGetFile = field "GetFile"
  set gUserName=field "UserName"
  if objectP (myFile) then set myFile= 0
  set myFile = new(xtra "fileio")
  --set Aes001=("gpath:Aes:"&gGetFile)
  set Aes001= gpath&(":Aes:"&gGetFile)

  if not voidP(Aes001) and not (Aes001= EMPTY) then
    openFile(myFile, Aes001, 1)
    if status (myFile) = 0 then
      set theFile = readFile(myFile)
      put theFile into field "Userfield"
      put "No" into field "UserAesFileLost"
    end if
  end if
  closeFile(myFile)
  set myFile =0
end

-- ===== member 88 [script] name='' spec=0001
on exitFrame
  if field "AesFileLost" = "no" then
    continue
  else
    if field "AesFileLost" = "yes" then
      go "AesFileLost"
    end if
  end if
end

-- ===== member 90 [script] name='' spec=0003
on checkPW
  global gInputBuffer
  put gInputBuffer&&field "Password" 
  if gInputBuffer = field "001Password" then 
    go frame "exit"
    put empty into gInputBuffer
  else
    put"-Sorry but that Password is incorrect-" into field "DummyPassword"
    updatestage
    clearGlobals 
    go the frame
  end if
  put "" into field "Password"
end

-- ===== member 91 [script] name='' spec=0003
on highlight6
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        put "-- You must enter a username first --" into field "DummyNewName"
        updatestage
        go the frame
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go  to frame 6
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (9) then
    repeat while rollOver (9)
      put "" into field "EnterName"
      updatestage
      go to frame 77
      abort
    end repeat
  end if
end

-- ===== member 92 [script] name='' spec=0001
on exitFrame
  highlight7
  updatestage
  go the frame
end

-- ===== member 93 [script] name='' spec=0003
on highlight
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        set guserEntername = field "EnterName"
        set gUserName=guserEntername
        put gUserName into field "UserName"
        go "newpassword"
        if the mouseUp then
          abort
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          go "no"
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if the mouseUp then
          go "quit"
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
end if

-- ===== member 94 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  put the number of lines in field "AesField" into lineCounter
  put lineCounter into field "AesLines"
  continue
  go to frame 75
end

-- ===== member 95 [script] name='' spec=0003
on highlight7
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        set guserEntername = field "EnterName"
        set gUserName=guserEntername
        put gUserName into field "UserName"
        if field "EnterName"="" then
          put "--- You must enter a user name ---" into field "DummyNewName"
          updatestage
          go to frame 76
          abort
        else
          FileNumber
          checkTwoNames
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go to frame 6
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
end

-- ===== member 96 [script] name='' spec=0001
on mouseUp
  abort
  go "no"
end

-- ===== member 97 [script] name='' spec=0001
on exitFrame
  highlight8
  updatestage
  go the frame
end

-- ===== member 98 [script] name='' spec=0001
on exitFrame
  readFromFile
  puppetsound 0
  put the number of lines in field "AesField" into lineCounter
  put lineCounter into field "AesLines"
  updatestage
end

-- ===== member 99 [script] name='' spec=0001
on exitFrame
  global gcount
  set gcount = field "AesLines" + 1
  
  put field "NewName" into line(gcount) of field "AesField"
  continue
  updatestage
end

-- ===== member 100 [script] name='' spec=0003
on writeToFile2
  global gNumberOfFile, gfileline,gpath
  set gpath = field "MACPATH"
  set gNumberOfFile= gfileline 
  put gNumberOfFile into field "NewFileNumberIs"
  if objectP(myFile) then set myFile = 0
  --set Aes=("gpath&:Aes:")
  set Aes= gpath&(":Aes:")
  set theFile = the text of field "NewUserstats"
  set myFile = new(xtra "fileio")
  put the moviePath=Aes
  if the moviePath = ""then
    alert "No moviePath! PleAes Try Again"
  else
    createFile( myFile, Aes&gNumberOfFile&".txt")
    openFile( myFile, Aes&gNumberOfFile&".txt",0)
    setfinderinfo( myfile, "TEXT ttxt")
    writeString( myFile, theFile)
  end if
  closeFile (myFile)
  set myFile = 0
end

-- ===== member 101 [script] name='' spec=0003
on checkTwoNames 
  if field "confirmed" ="yes" then
    put "Name used by a previous user." into field "DummyNewName"
    clearglobals
    go to frame 76
  else
    if field "confirmed" ="" then
      put ""into field "confirmed"
      go "newpassword"
      abort
    end if
  end if
  
end

-- ===== member 104 [script] name='' spec=0001
on exitFrame
  global gnewUserName
  put field "EnterName" into field "NewName"
  set AesLines=field "AesLines"+1
  set gnewUserName=field "NewName"
  put gnewUserName into line (AesLines) of field "AesField"
  -- checkTwoNames 
end

-- ===== member 105 [script] name='' spec=0001
on exitFrame
  quit
end

-- ===== member 108 [script] name='' spec=0001
on exitFrame
  highlight9
  updatestage
  go the frame
end

-- ===== member 109 [script] name='' spec=0003
on highlight9
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if field "Newpassword3"="" then
          put "-- You must enter a password! --" into field "DummyNewPassword"
          go to frame 86
        else
          go to frame 88
          abort
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go to frame 6
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
  
end

-- ===== member 110 [script] name='' spec=0001
on exitFrame
  global gfileline
  put the number of lines in field "AesField" into lineCounter
  put lineCounter into field "AesLines"
  set gfileline = lineCounter
  writeToFile
  put field "NewPassword" into line 3 of field "NewUserStats"
  encryption
  writeToFile2
end

-- ===== member 111 [script] name='' spec=0003
on writeToFile
  global gpath
  set gpath = field "MACPATH"
  if objectP(myFile) then set myFile = 0
  --  set Aes=("gpath&:Aes:")
  set Aes= gpath&(":Aes:")
  set theFile = the text of field "AesField"
  set myFile = new(xtra "fileio")
  put the moviePath=Aes
  if the moviePath = ""then
    alert "No moviePath! PleAes Try Again"
  else
    createFile( myFile, Aes&"Aes.txt")
    openFile( myFile, Aes&"Aes.txt",0)
    setfinderinfo( myfile, "TEXT ttxt")
    writeString( myFile, theFile)
  end if
  closeFile (myFile)
  set myFile = 0
  
end

-- ===== member 112 [script] name='' spec=0003
on readFromFile2
  global gUserFileNumber,gUserName,gpath
  set gpath = field "MACPATH"
  set gUserName=field "UserName"
  set gUserFileNumber=field "GetFile"
  if objectP (myFile) then set myFile= 0
  set myFile = new(xtra "fileio")
  --set Aes=("gpath&:Aes:")&gUserFileNumber
   set Aes= gpath&(":Aes:")&gUserFileNumber
  if not voidP(Aes) and not (Aes= EMPTY) then
    openFile(myFile, Aes, 1)
    if status (myFile) = 0 then
      set theFile = readFile(myFile)
      put theFile into field "UserData"
    else
      alert gUserName &" Sorry your personal file is Missing. You cannot continue from your previous section"
      go "lostfile"
    end if
  end if
  closeFile(myFile)
  set myFile =0
end

-- ===== member 113 [script] name='' spec=0003
on checkPW2
  global gInputBuffer
  put gInputBuffer&&field "Password" 
  if gInputBuffer = field "001Password" then 
    go frame "exit4"
    put empty into gInputBuffer
  else
    put"-Sorry but that Password is incorrect-" into field "DummyPassword"
    updatestage
    clearGlobals 
    go to frame 36
  end if
  put "" into field "Password"
end

-- ===== member 114 [script] name='encryption' spec=0003
-----------------------Encrypts User Passwords--------------------------

on encryption
  global gencryption
  set the itemDelimiter = "\"
  put line 3 of field "NewUserstats" into field "encryption"
  put the number of chars in field "encryption" into field "encryptionNum"
  set gencryption = field "encryption"
  put char 1 of  gencryption into field "encryption1"
  put char 2 of  gencryption into field "encryption2"
  put char 3 of  gencryption into field "encryption3"
  put char 4 of  gencryption into field "encryption4"
  put char 5 to 20 of gencryption into field "lastletters"
  put the charToNum of field "encryption1" into field "encryption1Num1"
  put the charToNum of field "encryption2" into field "encryption1Num2"
  put the charToNum of field "encryption3" into field "encryption1Num3"
  put the charToNum of field "encryption4" into field "encryption1Num4"
  put field "encryption1Num1"&"\"& field "encryption1Num2"&"\"&field "encryption1Num3"&"\"&field "encryption1Num4"&"\"&field "lastletters" into field "passwordecrypted"
  put field "passwordecrypted" into line 3 of field "NewUserStats"
end encryption

------------------Translates Encrypted Passwords------------------------

on translation
  global  gUnencryption,gUnencryptedletter
  set the itemDelimiter = "\"
  put line 3 of field "UserField" into field "passwordecrypted"
  set  gUnencryption = field "passwordecrypted"
  put the number of items ¬
  in  field "passwordecrypted" into field "numberofwords"
  set the itemDelimiter = "\"
  
  put item 1 of gUnencryption into field "passwordUnencrypted1"
  set gUnencryptedletter="passwordUnencrypted1"
  NumbersToLetters
  
  put item 2 of gUnencryption into field "passwordUnencrypted2"
  set gUnencryptedletter="passwordUnencrypted2"
  NumbersToLetters
  
  put item 3 of gUnencryption into field "passwordUnencrypted3"
  set gUnencryptedletter="passwordUnencrypted3"
  NumbersToLetters
  
  put item 4 of gUnencryption into field "passwordUnencrypted4"
  set gUnencryptedletter="passwordUnencrypted4"
  NumbersToLetters
  
  
  --This line below will be changed to the the Aespassword field --
  put item 5 of field "passwordecrypted" into field "lastletters2"
end translation

--------Translates Number to Letters and Letters to Numbers-------------

on NumbersToLetters
  global gUnencryptedletter,gfield
  if gUnencryptedletter="passwordUnencrypted1" then
    set gfield = "translation1"
  else
    if gUnencryptedletter="passwordUnencrypted2" then
      set gfield = "translation2"
    else
      if gUnencryptedletter="passwordUnencrypted3" then
        set gfield = "translation3"
      else
        if gUnencryptedletter="passwordUnencrypted4" then
          set gfield = "translation4"
        end if
      end if
    end if
  end if
  
  --------------------Upper CAes Letters---------------------------  
  
  if field (gUnencryptedletter) = 65 then 
    put "A" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 66 then 
    put "B" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 67 then 
    put "C" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 68 then 
    put "D" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 69 then 
    put "E" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 70 then 
    put "F" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 71 then 
    put "G" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 72 then 
    put "H" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 73 then 
    put "I" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 74 then 
    put "J" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 75 then 
    put "K" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 76 then 
    put "L" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 77 then 
    put "M" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 78 then 
    put "N" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 79 then 
    put "O" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 80 then 
    put "P" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 81 then 
    put "Q" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 82 then 
    put "R" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 83 then 
    put "S" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 84 then 
    put "T" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 85 then 
    put "U" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 86 then 
    put "V" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 87 then 
    put "W" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 88 then 
    put "X" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 89 then 
    put "Y" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 90 then 
    put "Z" into field (gfield)
  end if
  
  --------------------Lower CAes Letters---------------------------  
  
  if field (gUnencryptedletter) = 97 then 
    put "a" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 98 then 
    put "b" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 99 then 
    put "c" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 100 then 
    put "d" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 101 then 
    put "e" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 102 then 
    put "f" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 103 then 
    put "g" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 104 then 
    put "h" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 105 then 
    put "i" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 106 then 
    put "j" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 107 then 
    put "k" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 108 then 
    put "l" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 109 then 
    put "m" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 110 then 
    put "n" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 111 then 
    put "o" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 112 then 
    put "p" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 113 then 
    put "q" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 114 then 
    put "r" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 115 then 
    put "s" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 116 then 
    put "t" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 117 then 
    put "u" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 118 then 
    put "v" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 119 then 
    put "w" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 120 then 
    put "x" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 121 then 
    put "y" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 122 then 
    put "z" into field (gfield)
  end if
  
  --------------------Numbers---------------------------  
  
  if field (gUnencryptedletter) = 48 then 
    put "0" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 49 then 
    put "1" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 50 then 
    put "2" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 51 then 
    put "3" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 52 then 
    put "4" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 53 then 
    put "5" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 54 then 
    put "6" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 55 then 
    put "7" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 56 then 
    put "8" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 57 then 
    put "9" into field (gfield)
  end if
  
  ---------------------Shift & Number Keys ----------------------
  
  if field (gUnencryptedletter) = 33 then 
    put "!" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 64 then 
    put "@" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 35 then 
    put "#" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 36 then 
    put "$" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 37 then 
    put "%" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 94 then 
    put "^" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 38 then 
    put "&" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 42 then 
    put "*" into field (gfield)
  end if
  
  
  if field (gUnencryptedletter) = 40 then 
    put "(" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 41 then 
    put ")" into field (gfield)
  end if
  
  
  ---------------- All remaining Top Row Keys----------------------
  
  if field (gUnencryptedletter) = 45 then 
    put "[" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 61 then 
    put "]" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 92 then 
    put "{" into field (gfield)
  end if
  
  
  
  if field (gUnencryptedletter) = 95 then 
    put "}" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 43 then 
    put ";" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 124 then 
    put ":" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 126 then 
    put "'" into field (gfield)
  end if
  
  
  
  ---------------- All remaining letter Keys----------------------
  
  
  if field (gUnencryptedletter) = 60 then 
    put "<" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 44 then 
    put "," into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 62 then 
    put "<" into field (gfield)
  end if
  
  
  if field (gUnencryptedletter) = 46 then 
    put "." into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 63 then 
    put "?" into field (gfield)
  end if
  
  if field (gUnencryptedletter) = 47 then 
    put "/" into field (gfield)
  end if
  
  
  ---------------- Spacebar----------------------
  
  if field (gUnencryptedletter) = 32 then 
    put " " into field (gfield)
  end if
  
  -----------------------------------------------------
  put field "translation1" & field "translation2" & field "translation3" & field "translation4" into field "UnencryptedmasterPassword"
  
  put field "UnencryptedmasterPassword" & item 5 of field "passwordecrypted" into field "001password"
  
end NumbersToLetters

-- ===== member 116 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "macstart"
end

-- ===== member 117 [script] name='' spec=0001
on exitFrame
  global gWhatAesToRead,gGetFile,gUserName,gNumberOfFile,gfileline, gCarryPassword,gpath
  set gpath = field "MACPATH"
  set Aes= gpath&(":Aes:")
  set gNumberOfFile = field"NewFileNumberIs"
  set gWhatAesToRead = Aes&gNumberOfFile&".txt"
  put gpath&":" into field "MAC2"
  put field "MAC2" & field "WhatAesToRead" into field "WhatAesToRead2"
  put field "WhatAesToRead2" into field "WhatAesToRead"
  set gUserName = field "NewName"
  put gWhatAesToRead into field "WhatAesToRead"
  set gCarryPassword=field "passwordecrypted"
end

-- ===== member 118 [script] name='' spec=0001
on exitFrame
  global gWhatAesToRead,gGetFile,gUserName,gNumberOfFile,gfileline, gCarryPassword,gpath
  set gpath = field "MACPATH"
  set Aes= gpath&(":Aes:")
  set gNumberOfFile = field"NewFileNumberIs"
  set gWhatAesToRead = Aes&gNumberOfFile&".txt"
  set gUserName = field "NewName"
  put gWhatAesToRead into field "WhatAesToRead"
  set gCarryPassword="0"
end

-- ===== member 119 [script] name='' spec=0001
on exitFrame
  global gUserName,gWhatAesToRead,gCarryPassword,gpath
  set gUserName=field "EnterName"
  put gpath&":" into field "MAC2"
  put field "MAC2" & field "WhatAesToRead" into field "WhatAesToRead2"
  put field "WhatAesToRead2" into field "WhatAesToRead"
  set gWhatAesToRead = field "WhatAesToRead"
  set gCarryPassword=field "passwordecrypted"
  go to frame 1 of movie "macstart"
end

-- ===== member 120 [script] name='' spec=0001
on exitFrame
  global gpath
  set gpath = field "MACPATH"
  -- put "gpath:Aes:"&field "GetFile" into field "WhatAesToRead"
  put "Aes:"&field "GetFile" into field "WhatAesToRead"
end

-- ===== member 121 [script] name='' spec=0001
on exitFrame
  global gUserName,gWhatAesToRead,gCarryPassword,gpath
  set gpath = field "MACPATH"
  set gWhatAesToRead="gpath:Aes:1.txt"
  set gUserName="Dear Viewer" 
  set gCarryPassword="Browsing No CME"
  go to frame 1 of movie "macstart"
end

-- ===== member 122 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 123 [script] name='' spec=0001
on exitFrame
  global gUserName,gWhatAesToRead,gCarryPassword
  set gUserName=field "EnterName"
  set gWhatAesToRead = field "WhatAesToRead"
  set gCarryPassword= "0"
  go to frame 1 of movie "macstart"
end

-- ===== member 126 [script] name='' spec=0001
on exitFrame
  highlight10
  updatestage
  go the frame
end

-- ===== member 127 [script] name='' spec=0003
on highlight11
  global gInputBuffer2
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        if field "Newpassword2"= field "NewPassword" then
          go "masterexit"
          abort
        else
          put "--passwords did not match try again--" into field "DummyNewPassword4"
          put empty into gInputBuffer2
          put "" into field "NewPassword4"
          put "" into field "NewPassword"
          go to frame 91
          abort
        end if
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go to frame 6
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
  
end

-- ===== member 128 [script] name='' spec=0001
on exitFrame
  highlight11
  updatestage
  go the frame
end

-- ===== member 129 [script] name='' spec=0003
on highlight10
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        put "- You must enter your password again -" into field "DummyNewPassword4"
        updatestage
        go the frame
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = member 2
    repeat while rollOver (45)
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go  to frame 6
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (9) then
    repeat while rollOver (9)
      put "" into field "NewPassword4"
      updatestage
      go to frame 92
      abort
    end repeat
  end if
end

-- ===== member 130 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 131 [script] name='' spec=0001
on exitFrame
  put "" into field "NewPassword3"
end

-- ===== member 132 [script] name='' spec=0003
on FileNumber2
  set alist4 = line 1 to 1000 of field "AesField"
  
  if field "EnterName" = line 201 of alist4 then
    put "201" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 202 of alist4 then
    put "202" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 203 of alist4 then
    put "203" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 204 of alist4 then
    put "204" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 205 of alist4 then
    put "205" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 206 of alist4 then
    put "206" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 207 of alist4 then
    put "207" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 208 of alist4 then
    put "208" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 209 of alist4 then
    put "209" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 210 of alist4 then
    put "210" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 211 of alist4 then
    put "211" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 212 of alist4 then
    put "212" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 213 of alist4 then
    put "213" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 214 of alist4 then
    put "214" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 215 of alist4 then
    put "215" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 216 of alist4 then
    put "216" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 217 of alist4 then
    put "217" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 218 of alist4 then
    put "218" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 219 of alist4 then
    put "219" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 220 of alist4 then
    put "220" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 221 of alist4 then
    put "221" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 222 of alist4 then
    put "222" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 223 of alist4 then
    put "223" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 224 of alist4 then
    put "224" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 225 of alist4 then
    put "225" into field   "FileNumber"
    put "yes" into field "confirmed" 
  end if
  
  if field "EnterName" = line 226 of alist4 then
    put "226" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 227 of alist4 then
    put "227" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 228 of alist4 then
    put "228" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 229 of alist4 then
    put "229" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 230 of alist4 then
    put "230" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 231 of alist4 then
    put "231" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 232 of alist4 then
    put "232" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 233 of alist4 then
    put "233" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 234 of alist4 then
    put "234" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 235 of alist4 then
    put "235" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 236 of alist4 then
    put "236" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 237 of alist4 then
    put "237" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 238 of alist4 then
    put "238" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 239 of alist4 then
    put "239" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 240 of alist4 then
    put "240" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 241 of alist4 then
    put "241" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 242 of alist4 then
    put "242" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 243 of alist4 then
    put "243" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 244 of alist4 then
    put "244" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 245 of alist4 then
    put "245" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 246 of alist4 then
    put "246" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 247 of alist4 then
    put "247" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 248 of alist4 then
    put "248" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 249 of alist4 then
    put "249" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 250 of alist4 then
    put "250" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 251 of alist4 then
    put "251" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 252 of alist4 then
    put "252" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 253 of alist4 then
    put "253" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 254 of alist4 then
    put "254" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 255 of alist4 then
    put "255" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 256 of alist4 then
    put "256" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 257 of alist4 then
    put "257" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 258 of alist4 then
    put "258" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 259 of alist4 then
    put "259" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 260 of alist4 then
    put "260" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 261 of alist4 then
    put "261" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 262 of alist4 then
    put "262" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 263 of alist4 then
    put "263" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 264 of alist4 then
    put "264" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 265 of alist4 then
    put "265" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 266 of alist4 then
    put "266" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 267 of alist4 then
    put "267" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 268 of alist4 then
    put "268" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 269 of alist4 then
    put "269" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 270 of alist4 then
    put "270" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 271 of alist4 then
    put "271" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 272 of alist4 then
    put "272" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 273 of alist4 then
    put "273" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 274 of alist4 then
    put "274" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 275 of alist4 then
    put "275" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 276 of alist4 then
    put "276" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 277 of alist4 then
    put "277" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 278 of alist4 then
    put "278" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 279 of alist4 then
    put "279" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 280 of alist4 then
    put "280" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 281 of alist4 then
    put "281" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 282 of alist4 then
    put "282" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 283 of alist4 then
    put "283" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 284 of alist4 then
    put "284" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 285 of alist4 then
    put "285" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 286 of alist4 then
    put "286" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 287 of alist4 then
    put "287" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 288 of alist4 then
    put "288" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 289 of alist4 then
    put "289" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 290 of alist4 then
    put "290" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 291 of alist4 then
    put "291" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 292 of alist4 then
    put "292" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 293 of alist4 then
    put "293" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 294 of alist4 then
    put "294" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 295 of alist4 then
    put "295" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 296 of alist4 then
    put "296" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 297 of alist4 then
    put "297" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 298 of alist4 then
    put "298" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  if field "EnterName" = line 299 of alist4 then
    put "299" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  if field "EnterName" = line 300 of alist4 then
    put "300" into field "FileNumber"
    put "yes" into field "confirmed"
  end if
  
  
  put field "fileNumber"&".txt" into field "GetFile"
  
  
end

-- ===== member 133 [script] name='' spec=0001
on exitFrame
  global gUserName,gWhatAesToRead,gCarryPassword,gpath
  set gUserName= "Dear Viewer"
  put gpath&":" into field "MAC2"
  put field "MAC2" & "Aes:" & "1.txt" into field "WhatAesToRead2"
  put field "WhatAesToRead2" into field "WhatAesToRead"
  set gWhatAesToRead = field "WhatAesToRead"
  set gCarryPassword= "Browsing No CME"
  go to frame 1 of movie "macstart"
end

-- ===== member 169 [field] name='Password' spec=000000030001ffffffffffff0000000000000016015500160005000c
on keydown
  global gInputBuffer
  if the key = return then 
    do the frameLabel
    put " " into field "Password"
    abort
  end if  
  if charToNum(the key) <> 13 then
    put "*" after field "Password"
    put the key after gInputBuffer
  end if
  put the key&&charToNum(the key)&&gInputBuffer
  dontPassEvent
end


on keyup
  global gInputBuffer
  if the keycode = 51 then  
    put empty into field "Password"
    put empty into gInputBuffer
    put gInputBuffer into field "Password"
    dontPassEvent
  end if
  if the keycode = 117 then  
    put empty into field "Password"
    put empty into gInputBuffer
    put gInputBuffer into field "Password"
    dontPassEvent
  end if
end

-- ===== member 177 [field] name='NewPassword3' spec=000000020001ffffffffffff0000000000000017014a00170005000c
on keydown
  global gInputBuffer
  if the key = return then 
    do the frameLabel
    put " " into field "NewPassword3"
    abort
  end if  
  if charToNum(the key) <> 13 then
    put "*" after field "NewPassword3"
    put the key after gInputBuffer 
  end if
  put the key&&charToNum(the key)&&gInputBuffer 
  put gInputBuffer into field "NewPassword2"
  dontPassEvent
end


on keyup
  global gInputBuffer
  if the keycode = 51 then  
    put empty into field "NewPassword3"
    put empty into gInputBuffer
    put gInputBuffer into field "NewPassword2"
    dontPassEvent
  end if
  if the keycode = 117 then  
    put empty into field "NewPassword3"
    put empty into gInputBuffer
    put gInputBuffer into field "NewPassword2"
    dontPassEvent
  end if
end

-- ===== member 179 [field] name='NewPassword4' spec=000000030001ffffffffffff0000000000000010013d00100005000c
on mouseUp
on keydown
  global gInputBuffer2
  if the key = return then 
    do the frameLabel
    put " " into field "NewPassword4"
    abort
  end if  
  if charToNum(the key) <> 13 then
    put "*" after field "NewPassword4"
    put the key after gInputBuffer2 
  end if
  put the key&&charToNum(the key)&&gInputBuffer2 
  put gInputBuffer2 into field "NewPassword"
  dontPassEvent
end


on keyup
  global gInputBuffer2
  if the keycode = 51 then  
    put empty into field "NewPassword4"
    put empty into gInputBuffer2
    put gInputBuffer2 into field "NewPassword"
    dontPassEvent
  end if
  if the keycode = 117 then  
    put empty into field "NewPassword4"
    put empty into gInputBuffer2
    put gInputBuffer2 into field "NewPassword"
    dontPassEvent
  end if
end

-- ===== member 182 [field] name='gcount' spec=000000020000ffffffffffff0000000000000017014a001700050010
on keydown
  global gInputBuffer
  if the key = return then 
    do the frameLabel
    put " " into field "NewPassword"
    abort
  end if  
  if charToNum(the key) <> 13 then
    put "*" after field "NewPassword"
    put the key after gInputBuffer
  end if
  put the key&&charToNum(the key)&&gInputBuffer
  dontPassEvent
end

on keyup
  global gInputBuffer, gMasterPassword
  if the key = return then  put " " into field "NewPassword"
  put gInputBuffer&&field "NewPassword" into  gMasterPassword
  clearstuff
  
  put gMasterPassword into field "NewPassword2"
  dontPassEvent
end


on clearstuff
  if item 1 of field "NewPassword2" = "*" then
    put "" into item 1 of field "NewPassword2"
  end if
end



end if






on old
global gInputBuffer, gMasterPassword
put gInputBuffer&&field "NewPassword" into  gMasterPassword
put gMasterPassword into field "NewPassword2"
put empty into gInputBuffer
if the key = return then 
do the frameLabel
put " " into field "NewPassword"
abort
end if  
if charToNum(the key) <> 13 then
put "*" after field "NewPassword"
put the key after gInputBuffer
end if
put the key&&charToNum(the key)&&gInputBuffer
dontPassEvent
end

on old2
if the key = return then  put " " into field "NewPassword"  
dontPassEvent
end

